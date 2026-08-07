"""
TriNetra — End-to-end browser test
Verifies the full pipeline: load app → take photo → AI detects → 3D + result shows.
"""
import sys, time

# Ensure Unicode (Devanagari) can be printed on any Windows console.
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

from playwright.sync_api import sync_playwright

BASE = "http://localhost:4173"
PHOTO = r"C:\Users\Rushikesh\trinetra\tests\cup.jpg"

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        errors = []

        page.on("pageerror", lambda e: errors.append(f"PAGE ERROR: {e}"))
        page.on("console", lambda m: errors.append(f"CONSOLE {m.type}: {m.text}") if m.type == "error" else None)

        # 1. Home screen
        page.goto(BASE, wait_until="networkidle")
        assert "TriNetra" in page.title(), f"Bad title: {page.title()}"
        page.wait_for_selector(".home-screen", timeout=15000)
        print("OK: Home screen loaded")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\1_home.png")

        # 1b. Science / How it works screen
        page.click(".tool-btn >> nth=2")  # How it works (live=0, history=1, how=2, stats=3)
        page.wait_for_selector(".science-screen", timeout=10000)
        page.wait_for_selector(".science-card", timeout=10000)
        print("OK: Science screen loaded")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\1b_science.png")
        page.click(".icon-btn >> nth=0")
        page.wait_for_selector(".home-screen", timeout=10000)
        print("OK: Back to home from science")

        # 2. Go to camera
        page.click(".start-btn")
        page.wait_for_selector(".camera-screen", timeout=10000)
        print("OK: Camera screen loaded")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\2_camera.png")

        # 3. Upload photo (this is the demo path that always works — no camera needed)
        page.set_input_files("input[type=file]", PHOTO)
        page.wait_for_selector(".analyzing-screen", timeout=10000)
        print("OK: Analyzing screen shown")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\3_analyzing.png")

        # 4. Result screen (AI loads first time, can take a while)
        page.wait_for_selector(".result-screen", timeout=120000)
        page.wait_for_selector(".object-name", timeout=30000)
        name = page.inner_text(".object-name")
        print(f"OK: Result screen loaded — detected: {name}")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\4_result.png")

        # 4b. AI Vision panel present (photo + optional detection box)
        page.wait_for_selector(".ai-vision", timeout=10000)
        page.wait_for_selector(".ai-vision-frame", timeout=10000)
        print("OK: AI Vision panel present")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\4b_ai_vision.png")

        # 5. Check the Parts Explorer diagram rendered with hotspots
        time.sleep(1)
        page.wait_for_selector(".parts-explorer", timeout=20000)
        page.wait_for_selector(".part-dot", timeout=10000)
        dot_count = page.locator(".part-dot").count()
        assert dot_count >= 1, "Parts Explorer should have at least 1 hotspot"
        # Tap a part -> callout opens with info
        page.click(".part-dot >> nth=0")
        page.wait_for_selector(".parts-callout.open", timeout=10000)
        print(f"OK: Parts Explorer present with {dot_count} hotspots, callout opens on tap")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\5_result_parts.png")

        # 6. Usage guide navigation
        page.wait_for_selector(".usage-guide", timeout=10000)
        page.click(".step-nav-btn >> nth=1")
        time.sleep(0.3)
        print("OK: Usage guide navigation works")

        # 7. Language switch to Hindi then Marathi (selector is on result screen now)
        page.wait_for_selector(".lang-selector", timeout=10000)
        page.click("text=हिन्दी")
        time.sleep(0.8)
        print("OK: Switched to Hindi")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\6_hindi.png")
        page.click("text=मराठी")
        time.sleep(0.8)
        print("OK: Switched to Marathi")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\7_marathi.png")

        # 8. Voice button present and clickable
        page.wait_for_selector(".voice-btn", timeout=10000)
        page.click(".voice-btn")
        time.sleep(0.5)
        page.click(".voice-btn")  # stop
        print("OK: Voice button works")

        # 9. Quiz appears on the result screen
        page.wait_for_selector(".quiz", timeout=10000)
        page.click(".quiz-start")
        page.wait_for_selector(".quiz-option", timeout=10000)
        # Answer all questions with the FIRST option (which is the correct one)
        for _ in range(3):
            page.click(".quiz-option >> nth=0")
            page.wait_for_selector(".quiz-next", timeout=10000)
            page.click(".quiz-next")
            time.sleep(0.3)
        page.wait_for_selector(".quiz-done", timeout=10000)
        print("OK: Quiz completes with a score")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\8_quiz.png")

        # 10. Sample photo picker — back home, click a sample (bottle)
        page.click(".icon-btn >> nth=0")  # back arrow to home
        page.wait_for_selector(".home-screen", timeout=10000)
        page.wait_for_selector(".sample-btn", timeout=10000)
        page.click(".sample-btn >> nth=1")  # bottle
        page.wait_for_selector(".result-screen", timeout=120000)
        page.wait_for_selector(".object-name", timeout=30000)
        print("OK: Sample photo (bottle) analyzed")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\9_sample.png")

        # 11. History — back home, open history, verify entries exist
        page.click(".icon-btn >> nth=0")
        page.wait_for_selector(".home-screen", timeout=10000)
        page.click(".tool-btn >> nth=1")  # History (index: live=0, history=1)
        page.wait_for_selector(".history-screen", timeout=10000)
        page.wait_for_selector(".history-item", timeout=10000)
        count = page.locator(".history-item").count()
        assert count >= 1, "History should have at least 1 entry"
        print(f"OK: History has {count} saved scan(s)")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\10_history.png")

        # 12. Scan counter visible on home after scans
        page.click(".icon-btn >> nth=0")  # back to home
        page.wait_for_selector(".home-screen", timeout=10000)
        # Switch back to English so the counter text prints safely
        page.wait_for_selector(".lang-selector", timeout=10000)
        page.click("text=English")
        time.sleep(0.5)
        page.wait_for_selector(".scan-counter", timeout=10000)
        counter = page.inner_text(".scan-counter")
        print(f"OK: Scan counter shows: {counter.encode('ascii', 'replace').decode()}")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\11_counter.png")

        # 13. Stats screen — click My stats, verify cards + breakdown
        page.click(".tool-btn >> nth=3")  # Stats (live=0, history=1, how=2, stats=3)
        page.wait_for_selector(".stats-screen", timeout=10000)
        page.wait_for_selector(".stat-card", timeout=10000)
        page.wait_for_selector(".bar-row", timeout=10000)
        print("OK: Stats screen with breakdown loaded")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\12_stats.png")
        page.click(".start-btn")  # back to home

        # 14. Live AI button present on home
        page.wait_for_selector(".tool-btn.live", timeout=10000)
        print("OK: Live AI button present")
        page.screenshot(path=r"C:\Users\Rushikesh\trinetra\tests\13_live_btn.png")

        browser.close()

        if errors:
            print("\n--- Errors captured ---")
            for e in errors:
                print(e)
            sys.exit(1)
        else:
            print("\nALL TESTS PASSED — zero console errors!")

if __name__ == "__main__":
    main()
