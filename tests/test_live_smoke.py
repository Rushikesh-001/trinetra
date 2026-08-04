"""Live smoke test against the deployed TriNetra (gh-pages) — v4.1 fixes."""
import sys
import time
from playwright.sync_api import sync_playwright

BASE = "https://rushikesh-001.github.io/trinetra/"

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        errors = []
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))

        page.goto(BASE, wait_until="networkidle", timeout=60000)
        page.wait_for_selector(".home-screen", timeout=20000)
        print("OK: Live home screen loaded")

        # Language switch to Marathi works
        page.click(".lang-selector")
        page.click("text=मराठी")
        time.sleep(0.5)
        print("OK: Marathi switch")

        # Open sample photo → analyze
        page.wait_for_selector(".start-btn", timeout=10000)
        page.click(".start-btn")
        page.wait_for_selector(".camera-screen", timeout=10000)
        print("OK: Camera screen loaded")
        page.set_input_files("input[type=file]", r"C:\Users\Rushikesh\trinetra\public\samples\bottle.jpg")
        page.wait_for_selector(".analyzing-screen", timeout=10000)
        print("OK: Analyzing screen shown")
        page.wait_for_selector(".result-screen", timeout=120000)
        page.wait_for_selector(".object-name", timeout=30000)
        name = page.inner_text(".object-name")
        print(f"OK: Live result screen reached - detected: {name.encode('ascii','replace').decode()}")

        # 3D canvas present (WebGL fallback OR canvas — either means no white screen)
        page.wait_for_selector(".model-panel", timeout=10000)
        has3d = page.locator("canvas").count() > 0
        hasFallback = page.locator(".fallback-3d").count() > 0
        print(f"OK: Model panel present (canvas={has3d}, fallback={hasFallback})")

        # Quiz on result screen
        page.wait_for_selector(".quiz", timeout=10000)
        page.click(".quiz-start")
        page.wait_for_selector(".quiz-option", timeout=10000)
        page.click(".quiz-option >> nth=0")
        page.wait_for_selector(".quiz-next", timeout=10000)
        page.click(".quiz-next")
        print("OK: Quiz opens and accepts answer")

        # Back to home, history should show thumbnail entry
        page.click(".icon-btn >> nth=0")
        page.wait_for_selector(".home-screen", timeout=10000)
        print("OK: Back home")

        # History
        page.click(".tool-btn >> nth=1")
        page.wait_for_selector(".history-screen", timeout=10000)
        hist = page.locator(".history-item").count()
        print(f"OK: History has {hist} entry(ies)")
        thumbs = page.locator(".history-thumb").count()
        print(f"OK: Thumbnails rendered: {thumbs}")

        browser.close()
        if errors:
            print(f"\n--- {len(errors)} console errors ---")
            for e in errors[:8]:
                print(e)
            sys.exit(1)
        print("\nLIVE SMOKE TEST PASSED — zero console errors")

if __name__ == "__main__":
    main()
