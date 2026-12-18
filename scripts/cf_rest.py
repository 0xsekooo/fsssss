#!/usr/bin/env python3
"""Minimal Confluence REST helper for operator-owned tenants (1 rps, evidence-logged).

Usage:
  python3 cf_rest.py --who a --site numfusa --method GET --path '/wiki/rest/api/user/current'
  python3 cf_rest.py --who b --site gogle0points --method GET --path '/wiki/rest/api/space?limit=50'
Paths are joined to https://<site>.atlassian.net. Rate gate uses cap_relay.rate_gate.
"""
import argparse, json, os, sys, time, urllib.request, urllib.error, uuid
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cap_relay as cr

SITES = {
    "numfusa": "https://numfusa.atlassian.net",
    "gogle0points": "https://gogle0points.atlassian.net",
}
EV_DIR = os.path.join(cr.WS, "evidence", "rest")
os.makedirs(EV_DIR, exist_ok=True)


def call(who, site, method, path, body=None, headers=None, tag=None, save=True):
    host = SITES[site]
    url = host + path
    h = {
        "Cookie": cr.cookies_for(who, host=host.replace("https://", "")),
        "Accept": "application/json",
        "Origin": host,
        "Referer": host + "/",
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) bh-research",
    }
    data = None
    if body is not None:
        if isinstance(body, (dict, list)):
            data = json.dumps(body).encode()
            h.setdefault("Content-Type", "application/json")
        else:
            data = body.encode() if isinstance(body, str) else body
    if headers:
        h.update(headers)
    cr.rate_gate()
    req = urllib.request.Request(url, data=data, method=method.upper(), headers=h)
    try:
        r = urllib.request.urlopen(req, timeout=45)
        st, raw = r.status, r.read()
        rct = r.headers.get("Content-Type")
    except urllib.error.HTTPError as e:
        st, raw = e.code, e.read()
        rct = e.headers.get("Content-Type")
    txt = raw.decode("utf-8", "replace")
    fn = None
    if save:
        tag = tag or f"rest-{site}-{method.lower()}-{uuid.uuid4().hex[:6]}"
        ts = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
        fn = os.path.join(EV_DIR, f"{ts}_{tag}_{who}_{st}.json")
        rec = {"ts": ts, "who": who, "site": site, "method": method.upper(), "path": path,
               "request_body": cr.redact(body) if isinstance(body, (dict, list)) else "<raw>",
               "status": st, "content_type": rct, "response_text": txt[:30000]}
        with open(fn, "w") as f:
            json.dump(rec, f, indent=1)
        os.chmod(fn, 0o600)
    return st, txt, fn


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--who", required=True, choices=["a", "b"])
    ap.add_argument("--site", required=True, choices=list(SITES))
    ap.add_argument("--method", default="GET")
    ap.add_argument("--path", required=True)
    ap.add_argument("--body", default=None)
    ap.add_argument("--headers", default="{}")
    ap.add_argument("--tag", default=None)
    a = ap.parse_args()
    body = None
    if a.body is not None:
        try:
            body = json.loads(a.body)
        except Exception:
            body = a.body
    st, txt, fn = call(a.who, a.site, a.method, a.path, body, json.loads(a.headers), a.tag)
    print(json.dumps({"status": st, "body": txt[:12000], "evidence": fn}, indent=1)[:15000])


if __name__ == "__main__":
    main()
