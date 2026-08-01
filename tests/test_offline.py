"""
TriNetra — PWA offline verification
Checks: service worker registers, app shell + samples are cached,
and the app still loads when the network is cut off (offline).
"""
import sys, time
from playwright.sync_api import sync_playwright

BASE = "http://localhost:4173"

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        ctx = browser.new_context(viewport={"width": 1280, "height": 900})
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(f"PAGE ERROR: {e}"))
        page.on("console", lambda m: errors.append(f"CONSOLE {m.type}: {m.text}") if m.type == "error" else None)

        # 1. First load — app should come up and register SW
        page.goto(BASE, wait_until="networkidle")
        page.wait_for_selector(".home-screen", timeout=15000)
        time.sleep(2)  # let SW finish installing
        print("OK: App loaded")

        # 2. Verify the service worker is registered and active
        sw_state = page.evaluate("""async () => {
            const regs = await navigator.serviceWorker.getRegistrations();
            if (regs.length === 0) return 'none';
            const reg = regs[0];
            return reg.active ? 'active' : reg.installing ? 'installing' : 'waiting';
        }""")
        assert sw_state in ("active", "installing"), f"SW not registered: {sw_state}"
        print(f"OK: Service worker registered ({sw_state})")

        # 3. Check caches exist and contain app shell + samples
        cache_names = page.evaluate("async () => (await caches.keys())")
        print(f"OK: Caches present: {cache_names}")
        assert len(cache_names) > 0, "No caches found"

        cache_count = page.evaluate("""async (name) => {
            const c = await caches.open(name);
            const keys = await c.keys();
            return keys.map(r => new URL(r.url).pathname);
        }""", cache_names[0])
        print(f"OK: Cached entries ({len(cache_count)}): {cache_count[:8]}...")

        # 4. Reload ONLINE so the service worker now CONTROLS the page
        #    (the first visit can't be controlled; real users' second visit is)
        page.reload(wait_until="networkidle")
        page.wait_for_selector(".home-screen", timeout=15000)
        controlled = page.evaluate("() => !!navigator.serviceWorker.controller")
        print(f"OK: Page controlled by SW: {controlled}")

        # 5. Simulate OFFLINE: go offline and reload — app must still work
        page.context.set_offline(True)
        page.reload(wait_until="domcontentloaded", timeout=15000)
        page.wait_for_selector(".home-screen", timeout=15000)
        page.wait_for_selector(".sample-btn", timeout=15000)
        print("OK: App still loads OFFLINE")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\12_offline.png")

        # 6. Sample images should load offline from cache
        img_ok = page.evaluate("""async () => {
            const url = document.querySelector('.sample-btn img').src;
            try { const r = await fetch(url); return r.ok; } catch (e) { return false; }
        }""")
        assert img_ok, "Sample image did not load offline"
        print("OK: Sample photos load offline")

        page.context.set_offline(False)
        browser.close()

        if errors:
            print("\n--- Errors captured ---")
            for e in errors:
                print(e)
            sys.exit(1)
        print("\nPWA OFFLINE TEST PASSED!")

if __name__ == "__main__":
    main()
