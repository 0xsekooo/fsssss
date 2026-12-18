#!/usr/bin/env python3
"""Capture fresh Jira Forge relay request templates (with contextToken) for A and B.

Writes /root/bughunt/capable/jira_ctx_<who>.json (chmod 600). Prints only keys, never tokens.
"""
import json, os, sys
from playwright.sync_api import sync_playwright
import cap_pw

OUT = "/root/bughunt/capable"

def capture(who):
    with sync_playwright() as pw:
        b = pw.chromium.launch(headless=True, args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
        ctx = b.new_context(viewport={'width': 1600, 'height': 1100}, user_agent=cap_pw.UA)
        ctx.add_cookies(cap_pw.cookies(who))
        page = ctx.new_page()
        saved = {}
        def on_req(r):
            if 'gateway/api/graphql' in r.url:
                pd = r.post_data or ''
                if 'useInvokeExtensionRelayMutation' in pd:
                    try:
                        j = json.loads(pd)
                    except Exception:
                        return
                    inp = j.get('variables', {}).get('input', {})
                    ext = inp.get('extensionId', '')
                    mod = ext.split('/static/')[-1] if '/static/' in ext else ext
                    call = ((inp.get('payload') or {}).get('call') or {}).get('payload') or {}
                    path = call.get('path')
                    if mod in ('jira-issue-markdown', 'jira-issue-diagram') or path in (
                            'diagrams.jira.settings.get', 'diagrams.jira.settings.isAdmin'):
                        saved[f'{mod}:{path}'] = j
        page.on('request', on_req)
        page.goto('https://numfusa.atlassian.net/browse/CRM-7', wait_until='domcontentloaded', timeout=45000)
        page.wait_for_timeout(10000)
        for appname, appid in [('Markdown', '47a4b2c7-0f3b-46d1-880b-f7289c76966c'),
                               ('Diagram', 'e19c262b-81ab-46df-a5f3-4ee6f7108834')]:
            if not any(appid in f.url for f in page.frames):
                btn = page.get_by_role('button', name='View app actions')
                if btn.count():
                    btn.first.click(); page.wait_for_timeout(600)
                    it = page.get_by_role('menuitem', name=appname, exact=True)
                    if it.count():
                        it.first.click(); page.wait_for_timeout(9000)
        page.wait_for_timeout(3000)
        out_path = os.path.join(OUT, f'jira_ctx_{who}.json')
        json.dump(saved, open(out_path, 'w'), indent=1)
        os.chmod(out_path, 0o600)
        print(who, 'captured', [(k, len(json.dumps(v))) for k, v in saved.items()], '->', out_path)
        ctx.close(); b.close()

if __name__ == '__main__':
    for w in sys.argv[1:] or ['a', 'b']:
        capture(w)
