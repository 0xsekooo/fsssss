#!/usr/bin/env python3
"""Playwright capture helper for the Capable Forge app.

Usage:
  cap_pw.py capture --who b --space SD
  cap_pw.py show --file /tmp/cap_pw.json --filter opname
Loads the Capable space app page with the account's Firefox cookies, records
GraphQL/remote requests (including post bodies) and responses to
/root/bughunt/capable/evidence/network/<who>-<space>-<ts>.json (redacted) and
saves token files under capable/tokens/.
"""
import argparse, json, os, sqlite3, sys, time, base64
from datetime import datetime, timezone
from playwright.sync_api import sync_playwright

WS = '/root/bughunt/capable'
SITE = 'https://numfusa.atlassian.net'
APPID = '940ba09e-2961-4460-b5d2-92bc1d4754e8'
ENVID = 'a4748ec2-e494-4e79-8df6-4bef5e1e06a3'
SPACE_IDS = {'SD': '819204', 'SECRET': '1048578'}
UA = ('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 '
      '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36')


def cookies(who):
    db = f'{WS}/credentials-{who}-cookies.sqlite'
    con = sqlite3.connect(f'file:{db}?mode=ro', uri=True)
    out = []
    now = time.time()
    for host, name, val, path, exp, sec, http, same in con.execute(
            "select host,name,value,path,expiry,isSecure,isHttpOnly,sameSite from moz_cookies "
            "where host like '%atlassian%' or host like '%atlassian-dev.net%'"):
        if exp and exp > 10 ** 12:
            exp = exp / 1000.0
        if exp and 0 < exp < now:
            continue
        out.append({'name': name, 'value': val, 'domain': host, 'path': path or '/',
                    'expires': exp if exp else -1, 'secure': bool(sec),
                    'httpOnly': bool(http),
                    'sameSite': {0: 'None', 1: 'Lax', 2: 'Strict'}.get(same, 'Lax')})
    con.close()
    return out


def redact_obj(obj):
    if isinstance(obj, dict):
        out = {}
        for k, v in obj.items():
            if isinstance(v, str) and (k in ('contextToken', 'token', 'jwt', 'authorization')
                                       or v.startswith('eyJ') or len(v) > 800):
                out[k] = f'<redacted len={len(v)}>'
            else:
                out[k] = redact_obj(v)
        return out
    if isinstance(obj, list):
        return [redact_obj(x) for x in obj]
    if isinstance(obj, str) and (obj.startswith('eyJ') or len(obj) > 2000):
        return f'<redacted len={len(obj)}>'
    return obj


def b64payload(jwt):
    s = jwt.split('.')[1].replace('-', '+').replace('_', '/')
    s += '=' * (-len(s) % 4)
    return json.loads(base64.b64decode(s))


def capture(who, space, wait=10):
    os.makedirs(f'{WS}/evidence/network', exist_ok=True)
    os.makedirs(f'{WS}/tokens', exist_ok=True)
    recs = []
    pending = {}

    def on_request(req):
        u = req.url
        if ('gateway/api/graphql' in u or 'rest/internal' in u
                or 'client.api.app' in u or 'signInvocationToken' in u
                or 'InvokeExtension' in u or '/rest/internal/2/forge' in u):
            try:
                pd = req.post_data
            except Exception:
                pd = None
            rid = id(req)
            pending[rid] = {
                'ts': datetime.now(timezone.utc).isoformat(),
                'method': req.method, 'url': u,
                'post_data': pd[:200000] if isinstance(pd, str) else pd,
                'headers': {k: ('<redacted>' if k.lower() in ('cookie', 'authorization') else v)
                            for k, v in req.headers.items()},
            }

    def on_response(resp):
        req = resp.request
        rid = id(req)
        if rid in pending:
            rec = pending.pop(rid)
            rec['status'] = resp.status
            try:
                body = resp.text()
            except Exception:
                body = None
            rec['response_body'] = body[:400000] if isinstance(body, str) else None
            recs.append(rec)

    with sync_playwright() as pw:
        b = pw.chromium.launch(headless=True, args=['--no-sandbox', '--disable-dev-shm-usage',
                                                    '--disable-gpu'])
        ctx = b.new_context(viewport={'width': 1600, 'height': 1000}, user_agent=UA)
        ctx.add_cookies(cookies(who))
        page = ctx.new_page()
        page.on('request', on_request)
        page.on('response', on_response)
        url = f'{SITE}/wiki/spaces/{space}/apps/{APPID}/{ENVID}/page-space'
        page.goto(url, wait_until='domcontentloaded', timeout=90000)
        page.wait_for_timeout(wait * 1000)
        # also wait iframe app load
        try:
            for fr in page.frames:
                if 'cdn.prod.atlassian-dev.net' in fr.url:
                    fr.wait_for_load_state('domcontentloaded', timeout=15000)
        except Exception:
            pass
        page.wait_for_timeout(3000)
        ctx.close()
        b.close()

    # parse tokens and summarize
    ct = None
    itok = None
    mint_reqs = []
    invoke_reqs = []
    for r in recs:
        u = r['url']
        if 'useInvokeExtensionRelayMutation' in u:
            invoke_reqs.append(r)
            try:
                j = json.loads(r.get('response_body') or '')
                r2 = j.get('data', {}).get('invokeExtension', {})
                tok = (r2.get('contextToken') or {}).get('jwt')
                if tok and tok.count('.') == 2:
                    p = b64payload(tok)
                    if p.get('appId', '').endswith(APPID) and p.get('accountId'):
                        ct = tok
            except Exception:
                pass
        if 'signInvocationToken' in u:
            try:
                j = json.loads(r.get('response_body') or '')
                tok = ((j.get('data') or {}).get('signInvocationTokenForUI') or {}).get('forgeInvocationToken', {}).get('jwt')
                if tok and tok.count('.') == 2:
                    itok = tok
            except Exception:
                pass
        if 'useGetContextTokenMutation' in u or 'context/token' in u:
            mint_reqs.append(r)

    if ct:
        open(f'{WS}/tokens/{who}.jwt', 'w').write(ct)
        os.chmod(f'{WS}/tokens/{who}.jwt', 0o600)
        p = b64payload(ct)
        print('contextToken', who, p.get('accountId'), 'space', p.get('context', {}).get('spaceKey'), 'exp', p.get('exp'))
    else:
        print('contextToken MISSING for', who)
    if itok:
        open(f'{WS}/tokens/{who}.inv.jwt', 'w').write(itok)
        os.chmod(f'{WS}/tokens/{who}.inv.jwt', 0o600)
        p = b64payload(itok)
        print('invocationToken', who, p.get('principal'), 'exp', p.get('exp'))
    else:
        print('invocationToken MISSING for', who)

    ts = datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')
    rawfn = f'/tmp/cap_pw_{who}_{space}_{ts}.json'
    safe = []
    for r in recs:
        rr = dict(r)
        rr['post_data'] = redact_obj(r.get('post_data'))
        rr['response_body'] = redact_obj(r.get('response_body'))
        safe.append(rr)
    json.dump({'who': who, 'space': space, 'raw_file': rawfn, 'records': safe}, open(rawfn + '.safe', 'w'), indent=1)
    json.dump(recs, open(rawfn, 'w'), indent=1)
    os.chmod(rawfn, 0o600)
    print('captured', len(recs), 'network records ->', rawfn)
    print('invoke requests:', len(invoke_reqs), 'mint requests:', len(mint_reqs))
    # print request body shape for mint and first invoke (redacted)
    for label, items in [('MINT', mint_reqs), ('INVOKE', invoke_reqs)]:
        for it in items[:2]:
            print('---', label, it['url'][:160])
            pd = it.get('post_data')
            if isinstance(pd, str):
                try:
                    j = json.loads(pd)
                    print(json.dumps(redact_obj(j), indent=1)[:2500])
                except Exception:
                    print(pd[:1000])
    return 0


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest='cmd', required=True)
    c = sub.add_parser('capture')
    c.add_argument('--who', required=True, choices=['a', 'b'])
    c.add_argument('--space', default='SD')
    c.add_argument('--wait', type=int, default=10)
    a = ap.parse_args()
    if a.cmd == 'capture':
        return capture(a.who, a.space, a.wait)


if __name__ == '__main__':
    sys.exit(main())
