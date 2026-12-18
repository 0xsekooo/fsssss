#!/usr/bin/env python3
"""Install a free-trial Marketplace app on numfusa.atlassian.net via B's logged-in session."""
import sys, time, os
from playwright.sync_api import sync_playwright
import cap_pw

STATE = os.environ.get("MP_STATE", "/tmp/mp_b_state.json")
SITE_OPTION = os.environ.get("MP_SITE_OPTION", "numfusa (https://numfusa.atlassian.net)")
MP_WHO = os.environ.get("MP_WHO", "b")


def log(*a):
    print(*a, flush=True)


def install(app_id):
    base = f"https://marketplace.atlassian.com/apps/{app_id}?hosting=cloud"
    with sync_playwright() as pw:
        b = pw.chromium.launch(headless=True, args=["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"])
        kw = dict(viewport={"width": 1400, "height": 1000}, user_agent=cap_pw.UA)
        if os.path.exists(STATE):
            kw["storage_state"] = STATE
        ctx = b.new_context(**kw)
        ctx.add_cookies(cap_pw.cookies(MP_WHO))
        page = ctx.new_page()
        page.goto(base, wait_until="domcontentloaded", timeout=60000)
        page.wait_for_timeout(3000)
        def dismiss_cookies():
            for label in ("Reject all cookies", "Accept all cookies"):
                try:
                    btn = page.get_by_role("button", name=label)
                    if btn.count() and btn.first.is_visible():
                        btn.first.click(timeout=2000)
                        page.wait_for_timeout(700)
                        return True
                except Exception:
                    pass
            return False
        dismiss_cookies()
        log(app_id, "start", page.url, page.title(), "signin", page.get_by_text("Sign in", exact=True).count())

        def try_click():
            btn = page.get_by_role("button", name="Try it free", exact=True)
            if btn.count() == 0:
                btn = page.get_by_role("button", name="Try it Free", exact=True)
            if btn.count():
                try:
                    btn.first.click(timeout=5000)
                    page.wait_for_timeout(1200)
                    dismiss_cookies()
                    return True
                except Exception as e:
                    log("try click err", e)
            return False

        if not try_click():
            # maybe need login via modal/top nav
            ll = page.locator('a[data-testid="login-link"]')
            if ll.count():
                ll.first.click(); page.wait_for_timeout(8000)
            else:
                page.get_by_text("Sign in", exact=True).first.click(); page.wait_for_timeout(8000)
            try_click()
        page.wait_for_timeout(3500)
        # login link inside modal
        ll = page.locator('a[data-testid="login-link"]')
        for i in range(ll.count()):
            if ll.nth(i).is_visible():
                try:
                    ll.nth(i).click(timeout=5000); page.wait_for_timeout(8000)
                except Exception:
                    pass
                break
        sd = page.locator("[role=dialog]").filter(has_text="Select a site")
        vis = None
        for i in range(sd.count()):
            if sd.nth(i).is_visible():
                vis = sd.nth(i); break
        log(app_id, "visible site dialog", bool(vis))
        if not vis:
            # maybe modal needs more time or Try click again
            page.wait_for_timeout(3000)
            for i in range(sd.count()):
                if sd.nth(i).is_visible():
                    vis = sd.nth(i); break
        if not vis:
            log(app_id, "no site selector; dialogs", [(page.locator("[role=dialog]").nth(i).is_visible(), page.locator("[role=dialog]").nth(i).inner_text()[:120].replace("\n", " | ")) for i in range(page.locator("[role=dialog]").count())])
        else:
            cb = vis.get_by_role("combobox").first
            cb.click(); page.wait_for_timeout(500)
            opt = page.get_by_role("option", name=SITE_OPTION)
            log(app_id, "opt", opt.count())
            if opt.count() == 0:
                log(app_id, "options", [(o.get_attribute("value"), o.inner_text()) for o in page.locator("[role=option]").all()[:10]])
                ctx.close(); b.close(); return False
            opt.first.click(); page.wait_for_timeout(500)
            try:
                vis.get_by_text("Select a site", exact=True).first.click()
            except Exception as e:
                log(app_id, "heading click err", e)
            page.wait_for_timeout(500)
            rv = vis.get_by_role("button", name="Review", exact=True)
            if rv.count() == 0:
                log(app_id, "no Review button; body", vis.inner_text()[:300].replace("\n", " | "))
                ctx.close(); b.close(); return False
            rv.first.click(timeout=5000); page.wait_for_timeout(3000)
            sft = page.get_by_role("button", name="Start free trial", exact=True)
            clicked = False
            for i in range(sft.count()):
                if sft.nth(i).is_visible():
                    try:
                        sft.nth(i).click(timeout=5000); clicked = True; break
                    except Exception as e:
                        log(app_id, "sft err", e)
            log(app_id, "clicked start", clicked)
            if clicked:
                for t in range(30):
                    page.wait_for_timeout(3000)
                    txt = ""
                    try:
                        txt = page.locator("body").inner_text()
                    except Exception:
                        pass
                    if "App installed" in txt or "Get started" in txt or ("installed" in txt.lower() and "marketplace" in txt.lower()):
                        # verify page is in-product (wiki)
                        if "/wiki/" in page.url:
                            log(app_id, "INSTALLED t", (t + 1) * 3, page.url[:180], page.title())
                            break
                    if t in (2, 5, 8, 12, 16, 20):
                        log(app_id, "T+", (t + 1) * 3, page.url[:150], page.title(), "installed" in txt.lower(), "len", len(txt))
                else:
                    log(app_id, "not confirmed; body", page.locator("body").inner_text()[:300].replace("\n", " | "))
        ctx.storage_state(path=STATE)
        ctx.close(); b.close()
        return True


if __name__ == "__main__":
    for a in sys.argv[1:]:
        try:
            install(int(a))
        except Exception as e:
            log(a, "ERR", repr(e))
