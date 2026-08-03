"""Capture screenshots of the v2 app: home, result (multiple shapes), stats, history."""
import asyncio
import os
from pathlib import Path

from playwright.async_api import async_playwright

BASE = "http://localhost:4173"
SHOTS = Path(__file__).parent / "screenshots"
SHOTS.mkdir(exist_ok=True)

# Sample photos: (button text, filename) — visible on home sample grid
SAMPLES = [
    ("Bottle", "bottle"),
    ("Apple", "apple"),
    ("Chair", "chair"),
    ("Dog", "dog"),
    ("Laptop", "laptop"),
    ("Cup", "cup"),
]


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1280, "height": 900})

        console_errors = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: console_errors.append(str(e)))

        await page.goto(BASE, wait_until="networkidle")
        await page.wait_for_selector(".home-screen", timeout=15000)
        await asyncio.sleep(2.5)  # let hero animations settle
        await page.screenshot(path=str(SHOTS / "v2-home.png"))

        # Open how-it-works + stats quickly
        await page.click(".tool-btn >> nth=2")
        await page.wait_for_selector(".science-screen")
        await asyncio.sleep(1)
        await page.screenshot(path=str(SHOTS / "v2-science.png"))
        await page.click(".icon-btn >> nth=0")
        await page.wait_for_selector(".home-screen")

        await page.click(".tool-btn >> nth=3")
        await page.wait_for_selector(".stats-screen")
        await asyncio.sleep(1)
        await page.screenshot(path=str(SHOTS / "v2-stats.png"))
        await page.click(".icon-btn >> nth=0")
        await page.wait_for_selector(".home-screen")

        # Analyze several samples, screenshot each 3D result
        for label, key in SAMPLES:
            btn = page.locator(".sample-btn", has_text=label)
            if await btn.count() == 0:
                # try case-insensitive by data attr fallback: find all sample buttons
                all_btns = page.locator(".sample-btn")
                n = await all_btns.count()
                found = False
                for i in range(n):
                    txt = (await all_btns.nth(i).inner_text()).strip()
                    if txt.lower() == label.lower():
                        await all_btns.nth(i).click()
                        found = True
                        break
                if not found:
                    print(f"SKIP sample {label}: not found")
                    continue
            else:
                await btn.first.click()
            await page.wait_for_selector(".result-screen", timeout=20000)
            await asyncio.sleep(4.5)  # wait for model + auto-rotate frame
            await page.screenshot(path=str(SHOTS / f"v2-result-{key}.png"))
            await page.click(".result-topbar .icon-btn >> nth=0")  # back to home
            await page.wait_for_selector(".home-screen", timeout=15000)

        await page.screenshot(path=str(SHOTS / "v2-home-after.png"))
        await browser.close()

    print("SCREENSHOTS DONE")
    if console_errors:
        print("CONSOLE ERRORS:")
        for e in console_errors:
            print(" -", e)
    else:
        print("No console errors.")


asyncio.run(main())
