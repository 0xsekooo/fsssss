#!/usr/bin/env python3
"""Call the Capable suite Forge resolver in the second operator tenant (gogle0points).

Uses the captured useInvokeExtensionRelayMutation template in /tmp/t2_ctx.json
(contextToken + context) and A's gogle0points cookies. 1 req/s shared gate.
"""
import copy, json, os, time, urllib.request, urllib.error
import cap_relay as cr

SITE = "gogle0points.atlassian.net"
GQL_PATH = ("/gateway/api/graphql/pq/17357ad13472c97d7073c2a1eb4b600d98011b17893ba0a316e9e5de283bfc82"
            "?operation=useInvokeExtensionRelayMutation")
CTX_FILE = "/tmp/t2_ctx.json"
EV_DIR = os.path.join(cr.WS, "evidence", "t2_relay")
os.makedirs(EV_DIR, exist_ok=True)

def load_template():
    d = json.load(open(CTX_FILE))
    for k, v in d.items():
        return k, copy.deepcopy(v)
    raise RuntimeError("no template in " + CTX_FILE)

def token_expired():
    d = json.load(open(CTX_FILE))
    now = time.time()
    exps = []
    for v in d.values():
        tok = v.get("contextToken") or ""
        exps.append(cr.token_exp(tok) or 0)
    return (not exps) or max(exps) <= now + 20

def post_gql(body):
    c = cr.cookies_for("a", host=SITE)
    cr.rate_gate()
    req = urllib.request.Request("https://" + SITE + GQL_PATH, data=json.dumps(body).encode(), method="POST", headers={
        "Cookie": c, "Content-Type": "application/json", "Accept": "*/*",
        "Origin": "https://" + SITE, "Referer": "https://" + SITE + "/wiki/",
        "X-Requested-With": "XMLHttpRequest", "User-Agent": "Mozilla/5.0 bh-research"})
    try:
        r = urllib.request.urlopen(req, timeout=45); return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", "replace")

def call(path, inp=None, typ="query", tag=None, template_key=None):
    d = json.load(open(CTX_FILE))
    if template_key and template_key in d:
        tpl = d[template_key]
    else:
        tpl = next(iter(d.values()))
    body = {"operationName": "useInvokeExtensionRelayMutation", "variables": {"input": {
        "contextIds": tpl.get("contextIds"),
        "extensionId": tpl.get("extensionId"),
        "payload": {
            "call": copy.deepcopy(tpl.get("call") or {}),
            "context": tpl.get("context"),
            "contextToken": tpl.get("contextToken"),
        },
        "entryPoint": "resolver",
    }}}
    callp = body["variables"]["input"]["payload"]["call"]
    callp["payload"] = {"type": typ, "path": path, "input": inp, "isBatchCall": False}
    st, raw = post_gql(body)
    try:
        j = json.loads(raw)
    except Exception:
        j = {}
    ie = ((j.get("data") or {}).get("invokeExtension") or {})
    resp = ie.get("response")
    inner = resp.get("body") if isinstance(resp, dict) else resp
    tag = tag or ("t2-" + path.replace(".", "_"))
    ts = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
    fn = os.path.join(EV_DIR, f"{ts}_{tag}_a_{st}.json")
    rec = {"ts": ts, "who": "a", "tag": tag, "http_status": st,
           "request": cr.redact(body), "response_redacted": cr.redact(inner) if inner is not None else cr.redact(ie.get("errors"))}
    with open(fn, "w") as f:
        json.dump(rec, f, indent=1)
    os.chmod(fn, 0o600)
    with open(os.path.join(cr.WS, "t2-trace.jsonl"), "a") as f:
        f.write(json.dumps({"ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                            "path": path, "status": st, "success": ie.get("success"),
                            "evidence": os.path.relpath(fn, cr.WS)}) + "\n")
    return st, ie.get("success"), inner, fn

def describe(inner):
    if isinstance(inner, dict):
        if "error" in inner:
            e = inner["error"]
            return "ERR " + str((e.get("data") or {}).get("code")) + " " + str(e.get("message"))[:220]
        if "result" in inner:
            return "OK " + json.dumps(inner["result"].get("data"))[:500]
    return json.dumps(inner)[:400]
