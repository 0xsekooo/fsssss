#!/usr/bin/env python3
"""Relay helper for the Capable Jira apps (Markdown / Diagrams) on numfusa.atlassian.net.

Mints a Forge context token for a jira:issuePanel module via the same
useGetContextTokenMutation used by the Confluence relay, then invokes the app
resolver through useInvokeExtensionRelayMutation. 1 request/second, saved
redacted evidence under evidence/jira_relay/.
"""
import argparse, json, os, sys, time
import cap_relay as base

WS = base.WS
SITE = base.SITE
CLOUD = base.CLOUD
JIRA_CTX_ID = "ari:cloud:jira:e55b5a6d-274f-4b15-a4c1-35d3e335d6a4:workspace/8c100a6c-bfc1-411e-a6be-a30402ca9d5c"

APPS = {
    "diagram": {
        "app_id": "e19c262b-81ab-46df-a5f3-4ee6f7108834",
        "env_id": "0d6b7d80-669f-443a-a10d-abe3b7535e9e",
        "version": "5.6.0",
        "install": "2d77a3e6-c325-4d12-84a0-bcdd29d8080d",
        "module": "jira-issue-diagram",
        "ext_type": "jira:issuePanel",
    },
    "markdown": {
        "app_id": "47a4b2c7-0f3b-46d1-880b-f7289c76966c",
        "env_id": "ea6c9a04-c7d0-4946-bce2-3b6f98c6083d",
        "version": "4.6.0",
        "install": "859c6a83-83a0-40af-b63b-c1e25f057664",
        "module": "jira-issue-markdown",
        "ext_type": "jira:issuePanel",
    },
}

EV_DIR = os.path.join(WS, "evidence", "jira_relay")
os.makedirs(EV_DIR, exist_ok=True)
TRACE = os.path.join(WS, "jira-trace.jsonl")

def cfg(app):
    c = APPS[app]
    ext_id = f"ari:cloud:ecosystem::extension/{c['app_id']}/{c['env_id']}/static/{c['module']}"
    local_id = f"ari-cloud-ecosystem--extension-{c['app_id']}-{c['env_id']}-static-{c['module']}"
    return c, ext_id, local_id

def context_obj(who, app, issue="CRM-7", issue_id="10033", project_key="CRM", project_id="10001"):
    c, ext_id, local_id = cfg(app)
    return {
        "cloudId": CLOUD,
        "localId": local_id,
        "accountId": base.ACCOUNTS[who],
        "environmentId": c["env_id"],
        "environmentType": "PRODUCTION",
        "moduleKey": c["module"],
        "siteUrl": SITE,
        "appVersion": c["version"],
        "extension": {
            "issue": {"key": issue, "id": issue_id, "type": "Task", "typeId": "10008"},
            "project": {"id": project_id, "key": project_key, "type": "software"},
            "type": "jira:issuePanel",
            "jira": {"isNewNavigation": True},
        },
        "type": "jira:issuePanel",
    }

def mint_context(who, app, issue="CRM-7", issue_id="10033", project_key="CRM", project_id="10001"):
    c, ext_id, local_id = cfg(app)
    ctx = context_obj(who, app, issue, issue_id, project_key, project_id)
    mctx = dict(ctx); mctx.pop("cloudId", None); mctx.pop("accountId", None)
    variables = {
        "cloudId": CLOUD,
        "input": {
            "contextIds": [JIRA_CTX_ID],
            "extensionSpecificContexts": {
                "appVersion": c["version"],
                "context": mctx,
                "extensionId": ext_id,
                "extensionType": c["ext_type"],
                "installationId": c["install"],
            },
        },
    }
    st, raw = base.post_json(base.MINT_URL, {"operationName": "useGetContextTokenMutation", "variables": variables}, who)
    tok = None
    try:
        j = json.loads(raw)
        tok = (((j.get("data") or {}).get("confluence_generateForgeContextToken") or {})
               .get("forgeContextToken") or {}).get("jwt")
    except Exception:
        pass
    if not tok:
        raise RuntimeError(f"jira mint_context failed {st}: {raw[:500]}")
    return tok

def save_evidence(tag, who, payload, status, raw):
    ts = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
    fn = os.path.join(EV_DIR, f"{ts}_{tag}_{who}_{status}.json")
    try:
        parsed = json.loads(raw)
    except Exception:
        parsed = None
    rec = {"ts": ts, "who": who, "tag": tag, "http_status": status,
           "request": base.redact(payload),
           "response_redacted": base.redact(parsed) if parsed is not None else raw[:8000]}
    with open(fn, "w") as f:
        json.dump(rec, f, indent=1)
    os.chmod(fn, 0o600)
    return fn

def invoke(who, app, path, inp=None, rpc_type="query", tag=None,
           issue="CRM-7", issue_id="10033", project_key="CRM", project_id="10001",
           context_extra=None):
    c, ext_id, local_id = cfg(app)
    token = mint_context(who, app, issue, issue_id, project_key, project_id)
    ctx = context_obj(who, app, issue, issue_id, project_key, project_id)
    if context_extra:
        ctx.update(context_extra)
    variables = {"input": {
        "contextIds": [JIRA_CTX_ID],
        "extensionId": ext_id,
        "payload": {
            "call": {"functionKey": "rpc", "payload": {
                "type": rpc_type, "path": path, "input": inp, "isBatchCall": False}},
            "context": ctx,
            "contextToken": token,
        },
        "entryPoint": "resolver",
    }}
    body = {"operationName": "useInvokeExtensionRelayMutation", "variables": variables}
    st, raw = base.post_json(base.GQL_URL, body, who)
    body_out = None
    success = None
    try:
        j = json.loads(raw)
        r = (j.get("data") or {}).get("invokeExtension")
        if isinstance(r, dict):
            success = r.get("success")
            body_out = ((r.get("response") or {}).get("body"))
    except Exception:
        pass
    tag = tag or f"jira-{app}-{path.replace('.', '_')}"
    fn = save_evidence(tag, who, body, st, raw)
    err = ''
    if isinstance(body_out, dict) and isinstance(body_out.get("error"), dict):
        err = str(body_out["error"].get("message", ""))[:200]
    with open(TRACE, "a") as f:
        f.write(json.dumps({"ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                            "who": who, "function": "rpc", "tag": tag, "status": st,
                            "success": success, "evidence": os.path.relpath(fn, WS),
                            "error": err}) + "\n")
    return st, success, body_out, fn

def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("rpc")
    p.add_argument("--who", required=True, choices=["a", "b"])
    p.add_argument("--app", required=True, choices=list(APPS))
    p.add_argument("--path", required=True)
    p.add_argument("--input", default="null")
    p.add_argument("--type", default="query", choices=["query", "mutation"])
    p.add_argument("--tag", default=None)
    p.add_argument("--issue", default="CRM-7")
    p.add_argument("--issue-id", default="10033")
    p.add_argument("--project", default="CRM")
    p.add_argument("--project-id", default="10001")
    a = ap.parse_args()
    inp = json.loads(a.input) if a.input not in (None, "") else None
    st, success, body_out, fn = invoke(a.who, a.app, a.path, inp, a.type, a.tag,
                                       a.issue, a.issue_id, a.project, a.project_id)
    print(json.dumps({"status": st, "success": success, "body": body_out,
                      "evidence": fn}, indent=1)[:6000])

if __name__ == "__main__":
    main()
