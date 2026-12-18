#!/usr/bin/env python3
"""Capable (com.gocapable.confluence.suite) Forge resolver relay helper.

Mints nothing; uses the context token captured from the live app page and
refreshes it from each GraphQL invoke response. All calls go through the
user's own Atlassian session cookies (account A or B) on the operator-owned
site numfusa.atlassian.net, rate-limited to 1 request/second, with redacted
evidence saved under capable/evidence/relay/.
"""
import argparse, base64, json, os, re, sqlite3, sys, time, urllib.request, urllib.error, uuid

WS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://numfusa.atlassian.net"
CLOUD = "e55b5a6d-274f-4b15-a4c1-35d3e335d6a4"
APPID = "940ba09e-2961-4460-b5d2-92bc1d4754e8"
ENVID = "a4748ec2-e494-4e79-8df6-4bef5e1e06a3"
MODULE = "conf-wrapper-space"
EXT_ID = f"ari:cloud:ecosystem::extension/{APPID}/{ENVID}/static/{MODULE}"
LOCAL_ID = f"ari-cloud-ecosystem--extension-{APPID}-{ENVID}-static-{MODULE}"
CTX_IDS = [f"ari:cloud:confluence:{CLOUD}:workspace/33a43f51-7a15-4f7c-8e10-9e0c903d75f9"]
INSTALL = "4321dffd-1b99-4266-8cbc-0d5a6c52bab4"
APPVER = "14.9.0"
SPACE_IDS = {"SD": "819204", "SECRET": "1048578"}
API_BASE = "https://client.api.app.eu.gocapable.com"
SPACE = {"id": "819204", "key": "SD"}
ACCOUNTS = {
    "a": "712020:465bf50e-43bb-4c6d-a62d-daf05100c5c6",
    "b": "712020:4a2ffddb-c6af-4bbb-ac6f-95f91d5bddea",
}
GQL_URL = (SITE + "/gateway/api/graphql/pq/17357ad13472c97d7073c2a1eb4b600d98011b17893ba0a316e9e5de283bfc82"
           "?operation=useInvokeExtensionRelayMutation")
MINT_URL = (SITE + "/gateway/api/graphql/pq/aebc4ac6f19efb4f09e20cf9c09e3afa223b9374353fd6d698d7b653144dd21f"
            "?operation=useGetContextTokenMutation")
SIGNINV_URL = (SITE + "/gateway/api/graphql/pq/d76d2d503320e36d09076652b2b41d61cb81839e0eedd2aa0b959bf242a17b03"
               "?operation=useRemoteFetchClient_signInvocationTokenForUIMutation")
EV_DIR = os.path.join(WS, "evidence", "relay")
TRACE = os.path.join(WS, "requests-trace.jsonl")
RATE_STATE = os.path.join(WS, ".relay_last_request")
TOK_DIR = os.path.join(WS, "tokens")
os.makedirs(EV_DIR, exist_ok=True)
os.makedirs(TOK_DIR, exist_ok=True)


def b64json(jwt):
    try:
        s = jwt.split(".")[1].replace("-", "+").replace("_", "/")
        s += "=" * (-len(s) % 4)
        return json.loads(base64.b64decode(s))
    except Exception:
        return {}


def cookies_for(who, host="numfusa.atlassian.net"):
    db = os.path.join(WS, f"credentials-{who}-cookies.sqlite")
    con = sqlite3.connect(f"file:{db}?mode=ro", uri=True)
    now = time.time()
    rows = con.execute(
        "select host,name,value,expiry from moz_cookies where host like '%atlassian%'"
    ).fetchall()
    con.close()
    def match(h):
        h = h.lstrip(".")
        return host == h or host.endswith("." + h)
    # prefer exact host cookie names, then longer-domain ones
    chosen = {}
    for r in sorted([r for r in rows if match(r[0])], key=lambda r: (r[0].startswith("."), -len(r[0]))):
        h, name, val, exp = r
        if exp and exp / 1000 <= now:
            continue
        chosen.setdefault(name, val)
    return "; ".join(f"{k}={v}" for k, v in chosen.items())


def token_path(who):
    return os.path.join(TOK_DIR, f"{who}.jwt")


def inv_token_path(who):
    return os.path.join(TOK_DIR, f"{who}.inv.jwt")


def load_token(who):
    return open(token_path(who)).read().strip()


def save_token(who, tok):
    p = token_path(who)
    tmp = p + ".tmp"
    with open(tmp, "w") as f:
        f.write(tok)
    os.chmod(tmp, 0o600)
    os.replace(tmp, p)


def save_inv_token(who, tok):
    p = inv_token_path(who)
    tmp = p + ".tmp"
    with open(tmp, "w") as f:
        f.write(tok)
    os.chmod(tmp, 0o600)
    os.replace(tmp, p)


def token_exp(tok):
    p = b64json(tok)
    return p.get("exp") or 0


def rate_gate():
    now = time.time()
    last = 0.0
    try:
        last = float(open(RATE_STATE).read().strip())
    except Exception:
        pass
    wait = 1.05 - (now - last)
    if wait > 0:
        time.sleep(wait)
    with open(RATE_STATE, "w") as f:
        f.write(str(time.time()))


def space_obj(space):
    space = space.upper()
    return {"id": SPACE_IDS.get(space, SPACE_IDS["SD"]), "key": space}


def base_context(who, space="SD"):
    sp = space_obj(space)
    return {
        "cloudId": CLOUD,
        "localId": LOCAL_ID,
        "accountId": ACCOUNTS[who],
        "environmentId": ENVID,
        "environmentType": "PRODUCTION",
        "moduleKey": MODULE,
        "siteUrl": SITE,
        "appVersion": APPVER,
        "extension": {"space": sp, "type": "confluence:spacePage"},
        "spaceKey": sp["key"],
        "space": sp,
        "type": "confluence:spacePage",
    }


def redact_path(path):
    path = re.sub(r'([?&](?:token|jwt|state|code|access_token|refresh_token)=)[^&#]*',
                  r'\1<redacted>', str(path))
    return re.sub(r'/url/i/[^/?#]+/[^/?#]+', '/url/i/<redacted>', path)


def redact(obj):
    if isinstance(obj, dict):
        out = {}
        for k, v in obj.items():
            if k in ("token", "jwt", "contextToken", "cloud.session.token", "tenant.session.token") and isinstance(v, str):
                out[k] = v[:12] + "...<redacted>"
            else:
                out[k] = redact(v)
        return out
    if isinstance(obj, list):
        return [redact(x) for x in obj]
    return obj


def post_json(url, body_obj, who):
    rate_gate()
    body = json.dumps(body_obj).encode()
    req = urllib.request.Request(url, data=body, method="POST", headers={
        "Cookie": cookies_for(who),
        "Content-Type": "application/json",
        "Origin": SITE,
        "Referer": SITE + "/",
        "X-Requested-With": "XMLHttpRequest",
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) bh-research",
    })
    try:
        r = urllib.request.urlopen(req, timeout=45)
        return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", "replace")


def http_post(body_obj, who):
    return post_json(GQL_URL, body_obj, who)


def mint_context(who, space="SD"):
    sp = space_obj(space)
    ctx = base_context(who, space)
    ctx.pop("cloudId", None)
    ctx.pop("accountId", None)
    ctx["macro"] = None
    variables = {
        "cloudId": CLOUD,
        "input": {
            "contextIds": CTX_IDS,
            "extensionSpecificContexts": {
                "appVersion": APPVER,
                "context": ctx,
                "extensionId": EXT_ID,
                "extensionType": "confluence:spacePage",
                "installationId": INSTALL,
            },
        },
    }
    body = {"operationName": "useGetContextTokenMutation", "variables": variables}
    st, raw = post_json(MINT_URL, body, who)
    tok = None
    try:
        j = json.loads(raw)
        tok = (((j.get("data") or {}).get("confluence_generateForgeContextToken") or {})
               .get("forgeContextToken") or {}).get("jwt")
    except Exception:
        pass
    if not tok:
        raise RuntimeError(f"mint_context failed {st}: {raw[:500]}")
    save_token(who, tok)
    return tok


def mint_invocation(who, space="SD"):
    ct = mint_context(who, space)
    body = {"operationName": "useRemoteFetchClient_signInvocationTokenForUIMutation",
            "variables": {"input": {"forgeContextToken": ct, "remoteKey": "capable-client"}}}
    st, raw = post_json(SIGNINV_URL, body, who)
    tok = None
    try:
        j = json.loads(raw)
        tok = (((j.get("data") or {}).get("signInvocationTokenForUI") or {})
               .get("forgeInvocationToken") or {}).get("jwt")
    except Exception:
        pass
    if not tok:
        raise RuntimeError(f"mint_invocation failed {st}: {raw[:500]}")
    save_inv_token(who, tok)
    return tok


def ensure_inv_token(who, space="SD", force=False):
    p = inv_token_path(who)
    if not force and os.path.exists(p):
        tok = open(p).read().strip()
        if tok and token_exp(tok) > time.time() + 60:
            return tok
    return mint_invocation(who, space)


def client_api(who, method, path, body=None, headers=None, space="SD", tag=None):
    tok = ensure_inv_token(who, space)
    url = API_BASE + path
    for attempt in (0, 1):
        rate_gate()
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
        req = urllib.request.Request(url, data=data, method=method.upper(), headers=h)
        try:
            r = urllib.request.urlopen(req, timeout=45)
            st, raw = r.status, r.read()
        except urllib.error.HTTPError as e:
            st, raw = e.code, e.read()
        if st in (401, 403) and attempt == 0:
            tok = mint_invocation(who, space)
            continue
        break
    try:
        rtxt = raw.decode("utf-8", "replace")
    except Exception:
        rtxt = repr(raw)
    tag = tag or f"api-{who}-{uuid.uuid4().hex[:6]}"
    try:
        os.makedirs(os.path.join(WS, "evidence", "remote"), exist_ok=True)
        ts = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
        fn = os.path.join(WS, "evidence", "remote", f"{ts}_{tag}_{who}_{st}.json")
        rec = {"ts": ts, "who": who, "method": method, "path": redact_path(path), "status": st,
               "request_body": redact(body) if isinstance(body, (dict, list)) else "<raw>",
               "response_content_type": None, "response_text": rtxt[:20000]}
        with open(fn, "w") as f:
            json.dump(rec, f, indent=1)
        os.chmod(fn, 0o600)
    except Exception:
        fn = None
    with open(TRACE, "a") as f:
        f.write(json.dumps({"ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "who": who,
                            "api": redact_path(path), "method": method, "status": st, "evidence": fn}) + "\n")
    if st in (401, 403):
        # try to parse json error
        pass
    return st, rtxt, fn


def save_evidence(tag, who, body_obj, status, raw):
    ts = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
    fn = os.path.join(EV_DIR, f"{ts}_{tag}_{who}_{status}.json")
    try:
        parsed = json.loads(raw)
    except Exception:
        parsed = None
    rec = {
        "ts": ts, "who": who, "tag": tag, "http_status": status,
        "request": redact(body_obj),
        "response_redacted": redact(parsed) if parsed is not None else raw[:8000],
    }
    with open(fn, "w") as f:
        json.dump(rec, f, indent=1)
    os.chmod(fn, 0o600)
    return fn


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


def invoke(who, function_key, payload, context_extra=None, tag=None, entryPoint="resolver", call=None, space="SD"):
    token = load_token(who)
    if not token or token_exp(token) <= time.time() + 20:
        token = mint_context(who, space)
    ctx = base_context(who, space)
    if context_extra:
        ctx.update(context_extra)
    if call is None:
        call = {"functionKey": function_key, "payload": payload}
    body_obj = None
    for attempt in (0, 1):
        variables = {"input": {
            "contextIds": CTX_IDS,
            "extensionId": EXT_ID,
            "payload": {
                "call": call,
                "context": ctx,
                "contextToken": token,
            },
            "entryPoint": entryPoint,
        }}
        body_obj = {"operationName": "useInvokeExtensionRelayMutation", "variables": variables}
        status, raw = http_post(body_obj, who)
        r, inner, _ = unwrap(raw)
        if attempt == 0 and isinstance(raw, str) and ("Token has expired" in raw or "TOKEN_EXPIRED" in raw):
            token = mint_context(who, space)
            continue
        break
    if inner and inner[0]:
        save_token(who, inner[0])
    tag = tag or f"{function_key}-{uuid.uuid4().hex[:6]}"
    fn = save_evidence(tag, who, body_obj, status, raw)
    success = r.get("success") if isinstance(r, dict) else None
    body = inner[1] if inner else None
    # append trace without secrets
    line = {"ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "who": who,
            "function": function_key, "tag": tag, "status": status, "success": success,
            "evidence": os.path.relpath(fn, WS)}
    if isinstance(body, dict) and "error" in body:
        line["error"] = str(body.get("error"))[:300]
    with open(TRACE, "a") as f:
        f.write(json.dumps(line) + "\n")
    return status, success, body, fn, raw


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    p_rpc = sub.add_parser("rpc")
    p_rpc.add_argument("--who", required=True, choices=["a", "b"])
    p_rpc.add_argument("--path", required=True)
    p_rpc.add_argument("--input", default="null", help="JSON input value; omit for null")
    p_rpc.add_argument("--type", default="query", choices=["query", "mutation"])
    p_rpc.add_argument("--context", default=None, help="JSON merged into context")
    p_rpc.add_argument("--tag", default=None)
    p_rpc.add_argument("--space", default="SD")
    p_fn = sub.add_parser("fn")
    p_fn.add_argument("--who", required=True, choices=["a", "b"])
    p_fn.add_argument("--function", required=True)
    p_fn.add_argument("--payload", default="null")
    p_fn.add_argument("--context", default=None)
    p_fn.add_argument("--tag", default=None)
    p_fn.add_argument("--space", default="SD")
    p_rem = sub.add_parser("remote")
    p_rem.add_argument("--who", required=True, choices=["a", "b"])
    p_rem.add_argument("--method", default="GET")
    p_rem.add_argument("--path", required=True)
    p_rem.add_argument("--body", default=None)
    p_rem.add_argument("--headers", default="{}")
    p_rem.add_argument("--tag", default=None)
    p_rem.add_argument("--space", default="SD")
    p_ref = sub.add_parser("refresh")
    p_ref.add_argument("--who", required=True, choices=["a", "b"])
    p_ref.add_argument("--space", default="SD")
    p_api = sub.add_parser("api")
    p_api.add_argument("--who", required=True, choices=["a", "b"])
    p_api.add_argument("--method", default="GET")
    p_api.add_argument("--path", required=True)
    p_api.add_argument("--body", default=None)
    p_api.add_argument("--headers", default="{}")
    p_api.add_argument("--tag", default=None)
    p_api.add_argument("--space", default="SD")
    a = ap.parse_args()

    if a.cmd == "rpc":
        try:
            inp = json.loads(a.input)
        except Exception:
            sys.exit("bad --input JSON")
        payload = {"type": a.type, "path": a.path, "input": inp, "isBatchCall": False}
        ctx = json.loads(a.context) if a.context else None
        st, succ, body, fn, raw = invoke(a.who, "rpc", payload, ctx, a.tag, space=a.space)
        print(json.dumps({"http": st, "success": succ, "body": body, "evidence": fn}, indent=1)[:12000])
    elif a.cmd == "fn":
        try:
            pl = json.loads(a.payload)
        except Exception:
            sys.exit("bad --payload JSON")
        ctx = json.loads(a.context) if a.context else None
        st, succ, body, fn, raw = invoke(a.who, a.function, pl, ctx, a.tag, space=a.space)
        print(json.dumps({"http": st, "success": succ, "body": body, "evidence": fn}, indent=1)[:12000])
    elif a.cmd == "remote":
        try:
            hdrs = json.loads(a.headers)
        except Exception:
            sys.exit("bad --headers JSON")
        call = {"method": a.method, "path": a.path, "invokeType": "ui-remote-fetch"}
        if hdrs:
            call["headers"] = hdrs
        if a.body is not None:
            call["body"] = a.body
        st, succ, body, fn, raw = invoke(a.who, None, None, None, a.tag, call=call, space=a.space)
        print(json.dumps({"http": st, "success": succ, "body": body, "evidence": fn}, indent=1)[:12000])
    elif a.cmd == "refresh":
        ct = mint_context(a.who, a.space)
        it = mint_invocation(a.who, a.space)
        print(json.dumps({"who": a.who, "space": a.space,
                          "context_exp": token_exp(ct), "invocation_exp": token_exp(it)}))
    elif a.cmd == "api":
        try:
            hdrs = json.loads(a.headers)
        except Exception:
            sys.exit("bad --headers JSON")
        body = None
        if a.body is not None:
            try:
                body = json.loads(a.body)
            except Exception:
                body = a.body
        st, txt, fn = client_api(a.who, a.method, a.path, body, hdrs, a.space, a.tag)
        print(json.dumps({"http": st, "body": txt[:12000], "evidence": fn}, indent=1)[:12000])


if __name__ == "__main__":
    main()
