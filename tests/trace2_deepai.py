"""Trace ALL responses during Deep AI — find text/html served for .js/.wasm URLs."""
import asyncio
from playwright.async_api import async_playwright

BASE = "http://localhost:4173"


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1280, "height": 900})

        mismatched = []
        page.on("response", lambda r: mismatched.append(
            f"{r.url} -> {r.headers.get('content-type', '?')}"
        ) if (r.url.endswith('.js') or r.url.endswith('.wasm') or r.url.endswith('.mjs') or 'onnx' in r.url) else None)

        await page.goto(BASE, wait_until="networkidle")
        await page.wait_for_selector(".home-screen", timeout=15000)

        btn = page.locator(".sample-btn", has_text="Dog")
        await btn.first.click()
        await page.wait_for_selector(".result-screen", timeout=20000)
        await asyncio.sleep(2)

        await page.click(".deep-ai-btn")
        print("Waiting 60s...")
        await asyncio.sleep(60)

        print("\n--- js/wasm/onnx responses ---")
        seen = set()
        for m in mismatched:
            if m not in seen:
                seen.add(m)
                print(m)
        print(f"\nTotal: {len(mismatched)} unique: {len(seen)}")
        await browser.close()


asyncio.run(main())
