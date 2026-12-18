#!/usr/bin/env python3
"""Relay helper for the Capable Google Analytics for Confluence Forge app.

App: de.resolution.cloud.analytics.google (appId 185e4c1e-9a04-4fcb-8bff-db50509b5e65)
Environment: 755b5111-87f4-42df-9fc6-655212556f3b
Uses the same Atlassian site cookies as cap_relay and the same 1 rps state file.
Tokens/evidence are stored under capable/ga/.
"""
import argparse, json, os, time, urllib.parse, uuid

import cap_relay as base

WS = base.WS
SITE = base.SITE
CLOUD = base.CLOUD
APPID = "185e4c1e-9a04-4fcb-8bff-db50509b5e65"
ENVID = "755b5111-87f4-42df-9fc6-655212556f3b"
INSTALL = "805b18f9-848d-41c1-85c2-99ceff18fafd"
APPVER = "6.0.0"
DEFAULT_MODULE = "conf-ga-reports"
DEFAULT_EXT_TYPE = "confluence:globalPage"
CTX_IDS = base.CTX_IDS

GQL_URL = base.GQL_URL
MINT_URL = base.MINT_URL
SIGNINV_URL = base.SIGNINV_URL

GA_DIR = os.path.join(WS, "ga")
EV_DIR = os.path.join(GA_DIR, "evidence", "relay")
REMOTE_DIR = os.path.join(GA_DIR, "evidence", "remote")
TOK_DIR = os.path.join(GA_DIR, "tokens")
TRACE = os.path.join(GA_DIR, "requests-trace.jsonl")
for d in (EV_DIR, REMOTE_DIR, TOK_DIR):
    os.makedirs(d, exist_ok=True)


def ext_id(module):
    return f"ari:cloud:ecosystem::extension/{APPID}/{ENVID}/static/{module}"


def local_id(module):
    return f"ari-cloud-ecosystem--extension-{APPID}-{ENVID}-static-{module}"


def context_obj(who=None, module=DEFAULT_MODULE, ext_type=DEFAULT_EXT_TYPE, extra=None):
    ctx = {
        "appVersion": APPVER,
        "environmentId": ENVID,
        "environmentType": "PRODUCTION",
        "siteUrl": SITE,
        "extension": {"type": ext_type},
        "localId": local_id(module),
        "moduleKey": module,
        "type": ext_type,
        "macro": None,
    }
    if who:
        ctx["accountId"] = base.ACCOUNTS[who]
    if extra:
        ctx.update(extra)
    return ctx


def token_path(who, module=DEFAULT_MODULE):
    return os.path.join(TOK_DIR, f"{who}-{module}.jwt")


def inv_token_path(who, module=DEFAULT_MODULE):
    return os.path.join(TOK_DIR, f"{who}-{module}.inv.jwt")


def save_token(path, tok):
    tmp = path + ".tmp"
    with open(tmp, "w") as f:
        f.write(tok)
    os.chmod(tmp, 0o600)
    os.replace(tmp, path)


def load_token_file(path):
    try:
        return open(path).read().strip()
    except Exception:
        return None


def mint_context(who, module=DEFAULT_MODULE, ext_type=DEFAULT_EXT_TYPE, extra=None):
    ctx = context_obj(None, module, ext_type, extra)
    variables = {
        "cloudId": CLOUD,
        "input": {
            "contextIds": CTX_IDS,
            "extensionSpecificContexts": {
                "appVersion": APPVER,
                "context": ctx,
                "extensionId": ext_id(module),
                "extensionType": ext_type,
                "installationId": INSTALL,
            },
        },
    }
    body = {"operationName": "useGetContextTokenMutation", "variables": variables}
    st, raw = base.post_json(MINT_URL, body, who)
    tok = None
    try:
        j = json.loads(raw)
        tok = (((j.get("data") or {}).get("confluence_generateForgeContextToken") or {})
               .get("forgeContextToken") or {}).get("jwt")
    except Exception:
        pass
    if not tok:
        raise RuntimeError(f"ga mint_context failed {st}: {raw[:500]}")
    save_token(token_path(who, module), tok)
    return tok


def mint_invocation(who, module=DEFAULT_MODULE, ext_type=DEFAULT_EXT_TYPE):
    ct = mint_context(who, module, ext_type)
    body = {"operationName": "useRemoteFetchClient_signInvocationTokenForUIMutation",
            "variables": {"input": {"forgeContextToken": ct, "remoteKey": "capable-client"}}}
    st, raw = base.post_json(SIGNINV_URL, body, who)
    tok = None
    try:
        j = json.loads(raw)
        tok = (((j.get("data") or {}).get("signInvocationTokenForUI") or {})
               .get("forgeInvocationToken") or {}).get("jwt")
    except Exception:
        pass
    if not tok:
        raise RuntimeError(f"ga mint_invocation failed {st}: {raw[:500]}")
    save_token(inv_token_path(who, module), tok)
    return tok


def ensure_context(who, module=DEFAULT_MODULE, ext_type=DEFAULT_EXT_TYPE):
    p = token_path(who, module)
    tok = load_token_file(p)
    if tok and base.token_exp(tok) > time.time() + 20:
        return tok
    return mint_context(who, module, ext_type)


def ensure_invocation(who, module=DEFAULT_MODULE, ext_type=DEFAULT_EXT_TYPE):
    p = inv_token_path(who, module)
    tok = load_token_file(p)
    if tok and base.token_exp(tok) > time.time() + 60:
        return tok
    return mint_invocation(who, module, ext_type)


def unwrap(raw):
    try:
        j = json.loads(raw)
    except Exception:
        return None, None, raw
    r = j.get("data", {}).get("invokeExtension")
    if not isinstance(r, dict):
        return r, None, raw
    body = (r.get("response") or {}).get("body")
    ct = (r.get("contextToken") or {}).get("jwt") if isinstance(r.get("contextToken"), dict) else None
    return r, (ct, body), raw


def save_evidence(tag, who, body_obj, status, raw):
    ts = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
    fn = os.path.join(EV_DIR, f"{ts}_{tag}_{who}_{status}.json")
    try:
        parsed = json.loads(raw)
    except Exception:
        parsed = None
    rec = {
        "ts": ts, "who": who, "tag": tag, "http_status": status,
        "request": base.redact(body_obj),
        "response_redacted": base.redact(parsed) if parsed is not None else raw[:12000],
    }
    with open(fn, "w") as f:
        json.dump(rec, f, indent=1)
    os.chmod(fn, 0o600)
    return fn


def invoke(who, function_key, payload, module=DEFAULT_MODULE, ext_type=DEFAULT_EXT_TYPE,
           context_extra=None, tag=None, entry_point="resolver", call=None):
    token = ensure_context(who, module, ext_type)
    ctx = context_obj(who, module, ext_type)
    if context_extra:
        ctx.update(context_extra)
    if call is None:
        call = {"functionKey": function_key, "payload": payload}
    status = None
    raw = ""
    r = None
    inner = None
    for attempt in (0, 1):
        variables = {"input": {
            "contextIds": CTX_IDS,
            "extensionId": ext_id(module),
            "payload": {
                "call": call,
                "context": ctx,
                "contextToken": token,
            },
            "entryPoint": entry_point,
        }}
        body_obj = {"operationName": "useInvokeExtensionRelayMutation", "variables": variables}
        status, raw = base.post_json(GQL_URL, body_obj, who)
        r, inner, _ = unwrap(raw)
        if attempt == 0 and isinstance(raw, str) and ("Token has expired" in raw or "TOKEN_EXPIRED" in raw):
            token = mint_context(who, module, ext_type)
            continue
        break
    if inner and inner[0]:
        save_token(token_path(who, module), inner[0])
    tag = tag or f"ga-{function_key}-{uuid.uuid4().hex[:6]}"
    fn = save_evidence(tag, who, body_obj, status, raw)
    success = r.get("success") if isinstance(r, dict) else None
    body = inner[1] if inner else None
    line = {"ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "who": who,
            "function": function_key, "tag": tag, "status": status, "success": success,
            "evidence": os.path.relpath(fn, WS)}
    if isinstance(body, dict) and "error" in body:
        line["error"] = str(body.get("error"))[:300]
    with open(TRACE, "a") as f:
        f.write(json.dumps(line) + "\n")
    return status, success, body, fn, raw


def rpc(who, path, inp=None, typ="query", module=DEFAULT_MODULE, ext_type=DEFAULT_EXT_TYPE,
        tag=None, context_extra=None):
    call = {"functionKey": "rpc", "payload": {"type": typ, "path": path, "input": inp, "isBatchCall": False}}
    return invoke(who, "rpc", payload=None, module=module, ext_type=ext_type,
                  context_extra=context_extra, tag=tag, call=call)


def remote(who, method, path, body=None, headers=None, tag=None, module=DEFAULT_MODULE, ext_type=DEFAULT_EXT_TYPE):
    tok = ensure_invocation(who, module, ext_type)
    url = base.API_BASE + path
    for attempt in (0, 1):
        base.rate_gate()
        h = {
            "Authorization": "Bearer " + tok,
            "Origin": SITE,
            "Referer": SITE + "/",
            "Accept": "*/*",
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) bh-research",
        }
        if headers:
            h.update(headers)
        data = None
        if body is not None:
            if isinstance(body, (dict, list)):
                data = json.dumps(body).encode()
                h.setdefault("Content-Type", "application/json")
            else:
                data = body.encode() if isinstance(body, str) else body
        req = base.urllib.request.Request(url, data=data, method=method.upper(), headers=h)
        try:
            r = base.urllib.request.urlopen(req, timeout=45)
            st, raw = r.status, r.read()
        except base.urllib.error.HTTPError as e:
            st, raw = e.code, e.read()
        if st in (401, 403) and attempt == 0:
            tok = mint_invocation(who, module, ext_type)
            continue
        break
    try:
        rtxt = raw.decode("utf-8", "replace")
    except Exception:
        rtxt = repr(raw)
    tag = tag or f"ga-api-{who}-{uuid.uuid4().hex[:6]}"
    ts = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
    fn = os.path.join(REMOTE_DIR, f"{ts}_{tag}_{who}_{st}.json")
    rec = {"ts": ts, "who": who, "method": method, "path": base.redact_path(path), "status": st,
           "request_body": base.redact(body) if isinstance(body, (dict, list)) else base.redact(body),
           "response_text": rtxt[:20000]}
    with open(fn, "w") as f:
        json.dump(rec, f, indent=1)
    os.chmod(fn, 0o600)
    return st, rtxt, fn


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("rpc")
    p.add_argument("--who", required=True, choices=["a", "b"])
    p.add_argument("--path", required=True)
    p.add_argument("--input", default="null")
    p.add_argument("--type", default="query", choices=["query", "mutation"])
    p.add_argument("--module", default=DEFAULT_MODULE)
    p.add_argument("--ext-type", default=DEFAULT_EXT_TYPE)
    p.add_argument("--tag", default=None)
    p.add_argument("--context", default=None)
    p2 = sub.add_parser("fn")
    p2.add_argument("--who", required=True, choices=["a", "b"])
    p2.add_argument("--function", required=True)
    p2.add_argument("--payload", default="null")
    p2.add_argument("--module", default=DEFAULT_MODULE)
    p2.add_argument("--ext-type", default=DEFAULT_EXT_TYPE)
    p2.add_argument("--tag", default=None)
    p2.add_argument("--context", default=None)
    p3 = sub.add_parser("refresh")
    p3.add_argument("--who", required=True, choices=["a", "b"])
    p3.add_argument("--module", default=DEFAULT_MODULE)
    p3.add_argument("--ext-type", default=DEFAULT_EXT_TYPE)
    p4 = sub.add_parser("remote")
    p4.add_argument("--who", required=True, choices=["a", "b"])
    p4.add_argument("--method", default="GET")
    p4.add_argument("--path", required=True)
    p4.add_argument("--body", default=None)
    p4.add_argument("--headers", default="{}")
    p4.add_argument("--tag", default=None)
    a = ap.parse_args()
    if a.cmd == "rpc":
        inp = json.loads(a.input)
        ctx_extra = json.loads(a.context) if a.context else None
        st, succ, body, fn, raw = rpc(a.who, a.path, inp, a.type, a.module, a.ext_type, a.tag, ctx_extra)
        print(st, succ, fn)
        print(json.dumps(body, indent=1)[:6000] if body is not None else "")
    elif a.cmd == "fn":
        payload = json.loads(a.payload)
        ctx_extra = json.loads(a.context) if a.context else None
        st, succ, body, fn, raw = invoke(a.who, a.function, payload, a.module, a.ext_type, ctx_extra, a.tag)
        print(st, succ, fn)
        print(json.dumps(body, indent=1)[:6000] if body is not None else "")
    elif a.cmd == "refresh":
        t = mint_context(a.who, a.module, a.ext_type)
        it = mint_invocation(a.who, a.module, a.ext_type)
        print("context", len(t), "inv", len(it))
    elif a.cmd == "remote":
        body = json.loads(a.body) if a.body else None
        headers = json.loads(a.headers)
        st, txt, fn = remote(a.who, a.method, a.path, body, headers, a.tag)
        print(st, fn, txt[:4000])


if __name__ == "__main__":
    main()
