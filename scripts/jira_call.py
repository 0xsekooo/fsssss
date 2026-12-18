#!/usr/bin/env python3
"""Direct Jira Forge relay calls using a captured request template (fresh contextToken).

Templates come from capture_jira_ctx.py; tokens are short-lived (about 15 min).
"""
import copy, glob, json, os, time
import cap_relay as cr

WS = cr.WS
CTX = {
    'a': os.path.join(WS, 'jira_ctx_a.json'),
    'b': os.path.join(WS, 'jira_ctx_b.json'),
}
EV_DIR = os.path.join(WS, 'evidence', 'jira_relay')
os.makedirs(EV_DIR, exist_ok=True)

def template(who, module=None):
    d = json.load(open(CTX[who]))
    if module:
        for k, v in d.items():
            if k.startswith(module + ':'):
                return k.split(':', 1)[1], copy.deepcopy(v)
    for k, v in d.items():
        return k.split(':', 1)[1], copy.deepcopy(v)
    raise RuntimeError(f'no template for {who}')

def expired(who):
    """True if every captured token in the file is expired."""
    d = json.load(open(CTX[who]))
    now = time.time()
    exps = []
    for v in d.values():
        tok = v['variables']['input']['payload'].get('contextToken', '')
        exps.append(cr.token_exp(tok) or 0)
    return (not exps) or max(exps) <= now + 30

def call(who, path, inp=None, typ='query', module=None, tag=None):
    orig_path, body = template(who, module)
    callp = body['variables']['input']['payload']['call']
    callp['payload'] = {'type': typ, 'path': path, 'input': inp, 'isBatchCall': False}
    st, raw = cr.post_json(cr.GQL_URL, body, who)
    try:
        j = json.loads(raw)
    except Exception:
        j = {}
    ie = ((j or {}).get('data') or {}).get('invokeExtension') or {}
    resp = ie.get('response')
    inner = resp.get('body') if isinstance(resp, dict) else resp
    errs = ie.get('errors')
    tag = tag or ('jira-' + path.replace('.', '_'))
    ts = time.strftime('%Y%m%dT%H%M%SZ', time.gmtime())
    fn = os.path.join(EV_DIR, f'{ts}_{tag}_{who}_{st}.json')
    rec = {'ts': ts, 'who': who, 'tag': tag, 'http_status': st,
           'template_path': orig_path,
           'request': cr.redact({'call': callp, 'context': body['variables']['input']['payload'].get('context'),
                                 'extensionId': body['variables']['input'].get('extensionId')}),
           'response_redacted': cr.redact(inner) if inner is not None else cr.redact(errs)}
    with open(fn, 'w') as f:
        json.dump(rec, f, indent=1)
    os.chmod(fn, 0o600)
    with open(os.path.join(WS, 'jira-trace.jsonl'), 'a') as f:
        f.write(json.dumps({'ts': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()), 'who': who,
                            'path': path, 'http_status': st, 'success': ie.get('success'),
                            'evidence': os.path.relpath(fn, WS)}) + '\n')
    return st, ie.get('success'), inner, fn

def describe(inner):
    if isinstance(inner, dict):
        if 'error' in inner:
            e = inner['error']
            return 'ERR ' + str((e.get('data') or {}).get('code')) + ' ' + str(e.get('message'))[:300]
        if 'result' in inner:
            return 'OK ' + json.dumps(inner['result'].get('data'))[:500]
    return json.dumps(inner)[:500]
