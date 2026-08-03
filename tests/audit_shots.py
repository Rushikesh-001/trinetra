"""Capture current app screens to audit visual quality."""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1280, "height": 900}, device_scale_factor=1)
        errors = []
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: errors.append(str(err)))

        await page.goto("http://localhost:4173/", wait_until="networkidle")
        await page.wait_for_timeout(3000)
        await page.screenshot(path="audit-home.png", full_page=True)

        # Home screen (also capture at mobile size)
        mobile = await browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=1)
        await mobile.goto("http://localhost:4173/", wait_until="networkidle")
        await mobile.wait_for_timeout(3000)
        await mobile.screenshot(path="audit-home-mobile.png", full_page=True)

        print("Errors:", len(errors))
        for e in errors[:10]:
            print(" ", e)
        await browser.close()
        print("done")

asyncio.run(main())
