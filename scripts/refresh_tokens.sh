#!/usr/bin/env bash
# Refresh Forge context tokens + invocation tokens for accounts A/B from the
# live app page via the invisible-playwright MCP browser commands.
set -uo pipefail
WS=/root/bughunt/capable
SITE="https://numfusa.atlassian.net"
URL="$SITE/wiki/spaces/SD/apps/940ba09e-2961-4460-b5d2-92bc1d4754e8/a4748ec2-e494-4e79-8df6-4bef5e1e06a3/page-space"
mkdir -p "$WS/tokens"; chmod 700 "$WS/tokens"

refresh_one() {
  local br="$1" who="$2"
  mcp__invisible_playwright_browser_navigate --browser "$br" --url "$URL?r=$(date +%s%N)" >/dev/null 2>&1
  sleep 6
  local ok=0
  for i in 1 2 3 4; do
    mcp__invisible_playwright_browser_network --browser "$br" --url-contains "InvokeExtension" \
      --include-bodies --max-entries 10 --max-bytes 240000 > "/tmp/tok_${who}_inv.json" 2>/dev/null
    if grep -q 'contextToken' "/tmp/tok_${who}_inv.json"; then ok=1; break; fi
    sleep 2
  done
  mcp__invisible_playwright_browser_network --browser "$br" --url-contains "signInvocationToken" \
    --include-bodies --max-entries 5 --max-bytes 200000 > "/tmp/tok_${who}_signinv.json" 2>/dev/null
  python3 - "$who" <<'PY'
import json, base64, sys, os
who = sys.argv[1]
ws = '/root/bughunt/capable'
APP = '940ba09e-2961-4460-b5d2-92bc1d4754e8'
def payload(jwt):
    s = jwt.split('.')[1].replace('-', '+').replace('_', '/')
    s += '=' * (-len(s) % 4)
    return json.loads(base64.b64decode(s))
# context token
ct = None
try:
    d = json.load(open(f'/tmp/tok_{who}_inv.json'))
    for e in d.get('entries', []):
        try:
            j = json.loads(e.get('response_body') or '')
            r = j.get('data', {}).get('invokeExtension', {})
            c = (r.get('contextToken') or {}).get('jwt')
            if c and c.count('.') == 2:
                p = payload(c)
                if p.get('appId', '').endswith(APP):
                    ct = c
        except Exception:
            pass
except Exception as ex:
    print('ctx parse error', ex)
if ct:
    open(f'{ws}/tokens/{who}.jwt', 'w').write(ct)
    os.chmod(f'{ws}/tokens/{who}.jwt', 0o600)
    p = payload(ct)
    print(who, 'context token OK account=', p.get('accountId'), 'space=', p.get('context', {}).get('spaceKey'), 'exp=', p.get('exp'))
else:
    print(who, 'context token MISSING')
# invocation token
it = None
try:
    d = json.load(open(f'/tmp/tok_{who}_signinv.json'))
    for e in d.get('entries', []):
        try:
            j = json.loads(e.get('response_body') or '')
            r = j.get('data', {}).get('signInvocationTokenForUI', {}) or {}
            c = (r.get('forgeInvocationToken') or {}).get('jwt')
            if c and c.count('.') == 2:
                it = c
        except Exception:
            pass
except Exception as ex:
    print('inv parse error', ex)
if it:
    open(f'{ws}/tokens/{who}.inv.jwt', 'w').write(it)
    os.chmod(f'{ws}/tokens/{who}.inv.jwt', 0o600)
    p = payload(it)
    print(who, 'invocation token OK principal=', p.get('principal'), 'exp=', p.get('exp'))
else:
    print(who, 'invocation token MISSING')
PY
}

refresh_one main b
refresh_one support a
