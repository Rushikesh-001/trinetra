"""Test Deep AI (CLIP zero-shot) end-to-end in the browser.
WARNING: first run downloads ~150MB model — allow several minutes."""
import asyncio
from playwright.async_api import async_playwright

BASE = "http://localhost:4173"


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1280, "height": 900})

        console_errors = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: console_errors.append(str(e)))

        await page.goto(BASE, wait_until="networkidle")
        await page.wait_for_selector(".home-screen", timeout=15000)

        # Analyze the Dog sample (should detect as dog, then Deep AI should say a breed)
        btn = page.locator(".sample-btn", has_text="Dog")
        await btn.first.click()
        await page.wait_for_selector(".result-screen", timeout=20000)
        await asyncio.sleep(2)

        # Click Deep AI
        deep_btn = page.locator(".deep-ai-btn")
        await deep_btn.first.click()

        # Wait for result — poll for the answer element
        print("Waiting for Deep AI result (model download can take minutes)...")
        try:
            await page.wait_for_selector(".deep-ai-answer", timeout=420000)
            answer = await page.evaluate("document.querySelector('.deep-ai-answer')?.textContent ?? '?'")
            conf = await page.evaluate("document.querySelector('.deep-ai-conf')?.textContent ?? '?'")
            alts = await page.evaluate("[...document.querySelectorAll('.deep-ai-alt')].map(e => e.textContent).join(' | ')")
            print(f"DEEP AI ANSWER: {answer}")
            print(f"CONFIDENCE: {conf}")
            print(f"ALTERNATIVES: {alts}")
            await page.screenshot(path="tests/screenshots/v2-deepai-dog.png")
        except Exception as e:
            print(f"DEEP AI TIMEOUT/FAIL: {e}")
            warn = await page.evaluate("document.querySelector('.deep-ai-note')?.textContent ?? 'none'")
            print(f"note shown: {warn}")

        if console_errors:
            print("\nCONSOLE ERRORS:")
            for e in console_errors[:12]:
                print(" -", e)
        else:
            print("\nNo console errors.")
        await browser.close()


asyncio.run(main())
