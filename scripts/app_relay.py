#!/usr/bin/env python3
"""Generic relay helper for installed Capable-family Forge apps on numfusa.atlassian.net."""
import argparse, json, os, time, uuid
import cap_relay as base

SITE = base.SITE
CLOUD = base.CLOUD
CTX_IDS = base.CTX_IDS
APPVER_DEFAULT = None

APPS = {
    "miro": {
        "app_id": "dcbcbc4b-3c11-4fc8-bf86-9a9792019c41",
        "env_id": "76d79d63-c4df-41cc-98d2-bdbc44081444",
        "ver": "4.0.0",
        "install": "be2e8d64-71b2-4586-87ea-fa94f470ea3f",
        "module": "conf-miro-gallery",
        "ext_type": "confluence:spacePage",
        "kind": "space",
    },
    "smartsheet": {
        "app_id": "ace76f7e-3bb1-4f84-856f-01a8f0ca55e0",
        "env_id": "2aa5cdfd-c4c6-46f1-9b5e-3675e704b744",
        "ver": "5.0.0",
        "install": "6130fbfe-04cc-467a-ae8e-4fb7f61c892b",
        "module": "conf-smartsheet-gallery",
        "ext_type": "confluence:spacePage",
        "kind": "space",
    },
    "ga": {
        "app_id": "185e4c1e-9a04-4fcb-8bff-db50509b5e65",
        "env_id": "755b5111-87f4-42df-9fc6-655212556f3b",
        "ver": "6.0.0",
        "install": "805b18f9-848d-41c1-85c2-99ceff18fafd",
        "module": "conf-ga-reports",
        "ext_type": "confluence:globalPage",
        "kind": "global",
    },
}


def app_ctx(app, module=None, kind=None, space="SD"):
    cfg = APPS[app]
    module = module or cfg["module"]
    kind = kind or cfg["kind"]
    ext_type = cfg["ext_type"] if kind != "global" else "confluence:globalPage"
    ext_id = f"ari:cloud:ecosystem::extension/{cfg['app_id']}/{cfg['env_id']}/static/{module}"
    local_id = f"ari-cloud-ecosystem--extension-{cfg['app_id']}-{cfg['env_id']}-static-{module}"
    if kind == "space":
        sp = {"id": base.SPACE_IDS.get(space.upper(), base.SPACE_IDS["SD"]), "key": space.upper()}
        ctx = {
            "appVersion": cfg["ver"], "environmentId": cfg["env_id"], "environmentType": "PRODUCTION",
            "siteUrl": SITE, "extension": {"space": sp, "type": "confluence:spacePage"},
            "localId": local_id, "moduleKey": module, "spaceKey": sp["key"], "space": sp,
            "type": "confluence:spacePage", "macro": None,
        }
    else:
        ctx = {
            "appVersion": cfg["ver"], "environmentId": cfg["env_id"], "environmentType": "PRODUCTION",
            "siteUrl": SITE, "extension": {"type": "confluence:globalPage"},
            "localId": local_id, "moduleKey": module, "type": "confluence:globalPage", "macro": None,
        }
    return cfg, module, ext_type, ext_id, local_id, ctx


def app_dir(app):
    d = os.path.join(base.WS, app)
    for sub in ("evidence/relay", "evidence/remote", "tokens"):
        os.makedirs(os.path.join(d, sub), exist_ok=True)
    return d


def token_path(app, who, module):
    return os.path.join(app_dir(app), "tokens", f"{who}-{module}.jwt")


def inv_token_path(app, who, module):
    return os.path.join(app_dir(app), "tokens", f"{who}-{module}.inv.jwt")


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


def mint_context(app, who, module=None, kind=None, space="SD"):
    cfg, module, ext_type, ext_id, local_id, ctx = app_ctx(app, module, kind, space)
    variables = {
        "cloudId": CLOUD,
        "input": {
            "contextIds": CTX_IDS,
            "extensionSpecificContexts": {
                "appVersion": cfg["ver"],
                "context": ctx,
                "extensionId": ext_id,
                "extensionType": ext_type,
                "installationId": cfg["install"],
            },
        },
    }
    body = {"operationName": "useGetContextTokenMutation", "variables": variables}
    st, raw = base.post_json(base.MINT_URL, body, who)
    tok = None
    try:
        j = json.loads(raw)
        tok = (((j.get("data") or {}).get("confluence_generateForgeContextToken") or {})
               .get("forgeContextToken") or {}).get("jwt")
    except Exception:
        pass
    if not tok:
        raise RuntimeError(f"{app} mint_context failed {st}: {raw[:500]}")
    save_token(token_path(app, who, module), tok)
    return tok


def mint_invocation(app, who, module=None, kind=None, space="SD"):
    cfg, module, ext_type, ext_id, local_id, ctx = app_ctx(app, module, kind, space)
    ct = mint_context(app, who, module, kind, space)
    body = {"operationName": "useRemoteFetchClient_signInvocationTokenForUIMutation",
            "variables": {"input": {"forgeContextToken": ct, "remoteKey": "capable-client"}}}
    st, raw = base.post_json(base.SIGNINV_URL, body, who)
    tok = None
    try:
        j = json.loads(raw)
        tok = (((j.get("data") or {}).get("signInvocationTokenForUI") or {})
               .get("forgeInvocationToken") or {}).get("jwt")
    except Exception:
        pass
    if not tok:
        raise RuntimeError(f"{app} mint_invocation failed {st}: {raw[:500]}")
    save_token(inv_token_path(app, who, module), tok)
    return tok


def ensure_context(app, who, module=None, kind=None, space="SD"):
    cfg, module, ext_type, ext_id, local_id, ctx = app_ctx(app, module, kind, space)
    p = token_path(app, who, module)
    tok = load_token_file(p)
    if tok and base.token_exp(tok) > time.time() + 20:
        return tok
    return mint_context(app, who, module, kind, space)


def ensure_invocation(app, who, module=None, kind=None, space="SD"):
    cfg, module, ext_type, ext_id, local_id, ctx = app_ctx(app, module, kind, space)
    p = inv_token_path(app, who, module)
    tok = load_token_file(p)
    if tok and base.token_exp(tok) > time.time() + 60:
        return tok
    return mint_invocation(app, who, module, kind, space)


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


def save_evidence(app, tag, who, body_obj, status, raw):
    ts = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
    fn = os.path.join(app_dir(app), "evidence", "relay", f"{ts}_{tag}_{who}_{status}.json")
    try:
        parsed = json.loads(raw)
    except Exception:
        parsed = None
    rec = {"ts": ts, "who": who, "tag": tag, "http_status": status,
           "request": base.redact(body_obj),
           "response_redacted": base.redact(parsed) if parsed is not None else raw[:12000]}
    with open(fn, "w") as f:
        json.dump(rec, f, indent=1)
    os.chmod(fn, 0o600)
    return fn


def invoke(app, who, function_key, payload, module=None, kind=None, space="SD",
           context_extra=None, tag=None, entry_point="resolver", call=None):
    cfg, module, ext_type, ext_id, local_id, ctx = app_ctx(app, module, kind, space)
    token = ensure_context(app, who, module, kind, space)
    ctx_full = dict(ctx)
    if kind == "space":
        ctx_full["cloudId"] = CLOUD
    if context_extra:
        ctx_full.update(context_extra)
    if call is None:
        call = {"functionKey": function_key, "payload": payload}
    status = None; raw = ""; r = None; inner = None
    for attempt in (0, 1):
        variables = {"input": {
            "contextIds": CTX_IDS,
            "extensionId": ext_id,
            "payload": {"call": call, "context": ctx_full, "contextToken": token},
            "entryPoint": entry_point,
        }}
        body_obj = {"operationName": "useInvokeExtensionRelayMutation", "variables": variables}
        status, raw = base.post_json(base.GQL_URL, body_obj, who)
        r, inner, _ = unwrap(raw)
        if attempt == 0 and isinstance(raw, str) and ("Token has expired" in raw or "TOKEN_EXPIRED" in raw):
            token = mint_context(app, who, module, kind, space)
            continue
        break
    if inner and inner[0]:
        save_token(token_path(app, who, module), inner[0])
    tag = tag or f"{app}-{function_key}-{uuid.uuid4().hex[:6]}"
    fn = save_evidence(app, tag, who, body_obj, status, raw)
    success = r.get("success") if isinstance(r, dict) else None
    body = inner[1] if inner else None
    line = {"ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "app": app, "who": who,
            "function": function_key, "tag": tag, "status": status, "success": success,
            "evidence": os.path.relpath(fn, base.WS)}
    if isinstance(body, dict) and "error" in body:
        line["error"] = str(body.get("error"))[:300]
    with open(os.path.join(app_dir(app), "requests-trace.jsonl"), "a") as f:
        f.write(json.dumps(line) + "\n")
    return status, success, body, fn, raw


def rpc(app, who, path, inp=None, typ="query", module=None, kind=None, space="SD", tag=None, context_extra=None):
    call = {"functionKey": "rpc", "payload": {"type": typ, "path": path, "input": inp, "isBatchCall": False}}
    return invoke(app, who, "rpc", None, module=module, kind=kind, space=space,
                  context_extra=context_extra, tag=tag, call=call)
