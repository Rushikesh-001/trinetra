"""Verify Deep AI across multiple categories (model now cached)."""
import asyncio
from playwright.async_api import async_playwright

BASE = "http://localhost:4173"
SAMPLES = ["Dog", "Laptop", "TV", "Apple", "Chair"]


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1280, "height": 900})
        console_errors = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)

        await page.goto(BASE, wait_until="networkidle")
        await page.wait_for_selector(".home-screen", timeout=15000)

        for label in SAMPLES:
            btn = page.locator(".sample-btn", has_text=label)
            await btn.first.click()
            await page.wait_for_selector(".result-screen", timeout=20000)
            await asyncio.sleep(1.5)
            await page.click(".deep-ai-btn")
            try:
                await page.wait_for_selector(".deep-ai-answer", timeout=180000)
                answer = await page.evaluate("document.querySelector('.deep-ai-answer')?.textContent ?? '?'")
                conf = await page.evaluate("document.querySelector('.deep-ai-conf')?.textContent ?? '?'")
                print(f"{label:8} -> DEEP: {answer} ({conf})")
                await page.screenshot(path=f"tests/screenshots/v2-deepai-{label.lower()}.png")
            except Exception as e:
                note = await page.evaluate("document.querySelector('.deep-ai-note')?.textContent ?? '?'")
                print(f"{label:8} -> FAIL: {note[:60]}")
            await page.click(".result-topbar .icon-btn >> nth=0")
            await page.wait_for_selector(".home-screen", timeout=15000)

        if console_errors:
            print("\nCONSOLE ERRORS:")
            for e in console_errors[:8]:
                print(" -", e)
        else:
            print("\nNo console errors.")
        await browser.close()


asyncio.run(main())
