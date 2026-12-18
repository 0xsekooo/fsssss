#!/usr/bin/env python3
"""Relay helper for the second operator tenant (gogle0points.atlassian.net)."""
import json, os, time, urllib.request, urllib.error
import cap_relay as cr

SITE = "https://gogle0points.atlassian.net"
HOST = "gogle0points.atlassian.net"
CLOUD = "9476e477-625b-48ff-97cb-8ab376cb4575"
WORKSPACE = "725b1575-72db-4d46-bc69-1fc64dcc4b05"
INSTALL = "b4cdb844-dc4a-4dcd-89b3-f812cc1ec527"
CTX_IDS = [f"ari:cloud:confluence:{CLOUD}:workspace/{WORKSPACE}"]
SPACES = {"BHTEST": {"id": "1277954", "key": "BHTEST"}}
APPVER = "14.9.0"
EV_DIR = os.path.join(cr.WS, "evidence", "t2_relay")
TRACE = os.path.join(cr.WS, "t2-trace.jsonl")
os.makedirs(EV_DIR, exist_ok=True)

_MINT_PATH = cr.MINT_URL.split("atlassian.net", 1)[1]
_GQL_PATH = cr.GQL_URL.split("atlassian.net", 1)[1]

def _post(host, path, body, who):
    cr.rate_gate()
    req = urllib.request.Request("https://" + host + path, data=json.dumps(body).encode(),
        method="POST", headers={
            "Cookie": cr.cookies_for(who, host=host), "Content-Type": "application/json",
            "Origin": "https://" + host, "Referer": "https://" + host + "/",
            "X-Requested-With": "XMLHttpRequest", "User-Agent": "Mozilla/5.0 bh-research"})
    try:
        r = urllib.request.urlopen(req, timeout=45)
        return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", "replace")

def base_context(who, space="BHTEST"):
    sp = SPACES.get(space.upper(), SPACES["BHTEST"])
    return {"localId": cr.LOCAL_ID, "environmentId": cr.ENVID, "environmentType": "PRODUCTION",
            "moduleKey": "conf-wrapper-space", "siteUrl": SITE, "appVersion": APPVER,
            "extension": {"space": sp, "type": "confluence:spacePage"},
            "spaceKey": sp["key"], "space": sp, "type": "confluence:spacePage", "macro": None}

def mint_context(who="a", space="BHTEST"):
    ctx = base_context(who, space)
    variables = {"cloudId": CLOUD, "input": {"contextIds": CTX_IDS,
        "extensionSpecificContexts": {"appVersion": APPVER, "context": ctx,
            "extensionId": cr.EXT_ID, "extensionType": "confluence:spacePage",
            "installationId": INSTALL}}}
    st, raw = _post(HOST, _MINT_PATH, {"operationName": "useGetContextTokenMutation", "variables": variables}, who)
    j = json.loads(raw)
    tok = (((j.get("data") or {}).get("confluence_generateForgeContextToken") or {})
           .get("forgeContextToken") or {}).get("jwt")
    if not tok:
        raise RuntimeError(f"t2 mint failed {st}: {raw[:400]}")
    return tok

def invoke(who, path, inp=None, typ="query", tag=None, context_extra=None, space="BHTEST"):
    tok = mint_context(who, space)
    ctx = base_context(who, space)
    if context_extra:
        ctx.update(context_extra)
    call = {"functionKey": "rpc", "payload": {"type": typ, "path": path, "input": inp, "isBatchCall": False}}
    variables = {"input": {"contextIds": CTX_IDS, "extensionId": cr.EXT_ID,
        "payload": {"call": call, "context": ctx, "contextToken": tok}, "entryPoint": "resolver"}}
    body = {"operationName": "useInvokeExtensionRelayMutation", "variables": variables}
    st, raw = _post(HOST, _GQL_PATH, body, who)
    try:
        j = json.loads(raw)
    except Exception:
        j = {}
    ie = ((j.get("data") or {}).get("invokeExtension") or {})
    resp = ie.get("response")
    inner = resp.get("body") if isinstance(resp, dict) else resp
    tag = tag or ("t2-" + path.replace(".", "_"))
    ts = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
    fn = os.path.join(EV_DIR, f"{ts}_{tag}_{who}_{st}.json")
    rec = {"ts": ts, "who": who, "tag": tag, "http_status": st, "request": cr.redact(body),
           "response_redacted": cr.redact(inner) if inner is not None else cr.redact(ie.get("errors"))}
    with open(fn, "w") as f:
        json.dump(rec, f, indent=1)
    os.chmod(fn, 0o600)
    with open(TRACE, "a") as f:
        f.write(json.dumps({"ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "path": path,
                            "status": st, "success": ie.get("success"), "evidence": os.path.relpath(fn, cr.WS)}) + "\n")
    return st, ie.get("success"), inner, fn

def brief(inner):
    if isinstance(inner, dict):
        if "error" in inner:
            e = inner["error"]
            return "ERR " + str((e.get("data") or {}).get("code")) + " " + str(e.get("message"))[:250]
        if "result" in inner:
            return "OK " + json.dumps(inner["result"].get("data"))[:500]
    return json.dumps(inner)[:300]

if __name__ == "__main__":
    import sys
    path = sys.argv[1]
    inp = json.loads(sys.argv[2]) if len(sys.argv) > 2 else None
    typ = sys.argv[3] if len(sys.argv) > 3 else "query"
    st, succ, inner, fn = invoke("a", path, inp, typ)
    print(st, succ, brief(inner), fn)
