"""Trace the failing module request for Deep AI."""
import asyncio
from playwright.async_api import async_playwright

BASE = "http://localhost:4173"


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1280, "height": 900})

        failed = []
        page.on("requestfailed", lambda r: failed.append(f"FAILED {r.url} :: {r.failure}"))
        page.on("response", lambda r: failed.append(f"RESP {r.status} {r.url}") if r.status >= 400 else None)

        await page.goto(BASE, wait_until="networkidle")
        await page.wait_for_selector(".home-screen", timeout=15000)

        btn = page.locator(".sample-btn", has_text="Dog")
        await btn.first.click()
        await page.wait_for_selector(".result-screen", timeout=20000)
        await asyncio.sleep(2)

        await page.click(".deep-ai-btn")
        print("Waiting 45s...")
        await asyncio.sleep(45)

        print("\n--- Failed / 4xx requests ---")
        seen = set()
        for f in failed:
            if f not in seen:
                seen.add(f)
                print(f)
        await browser.close()


asyncio.run(main())
