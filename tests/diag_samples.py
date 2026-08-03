"""Diagnose what COCO-SSD actually detects in each sample image."""
import asyncio
from playwright.async_api import async_playwright

BASE = "http://localhost:4173"

SAMPLES = ["Banana", "Bottle", "Chair", "Cup", "Cell Phone", "Book", "Dog", "Cat",
           "Apple", "Orange", "Laptop", "TV", "Remote", "Scissors"]


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1280, "height": 900})

        # Inject a detection diag: we read the detection data from the result screen's
        # debug hook after each sample.
        await page.goto(BASE, wait_until="networkidle")
        await page.wait_for_selector(".home-screen", timeout=15000)

        # Add a hook reader: the app stores detection via AIVisionPanel. We can read
        # from the window hook once the AI detection completes.
        await page.evaluate("""
            window.__triNetraDetections = null;
            // Poll the rendered result: look for the detection label text
            window.__readDetection = () => {
                const labels = [...document.querySelectorAll('.detect-label, .result-object, .object-name')];
                return labels.map(l => l.textContent.trim()).join(' | ');
            };
        """)

        for label in SAMPLES:
            btn = page.locator(".sample-btn", has_text=label)
            if await btn.count() == 0:
                print(f"{label:11} -> SAMPLE NOT FOUND")
                continue
            await btn.first.click()
            await page.wait_for_selector(".result-screen", timeout=25000)
            # wait for AI to finish and knowledge to populate
            await asyncio.sleep(3.5)
            obj_name = await page.evaluate("document.querySelector('.object-name')?.textContent.trim() ?? '?'")
            ai_label = await page.evaluate("document.querySelector('.detect-label')?.textContent.trim() ?? '?'")
            conf = await page.evaluate("document.querySelector('.conf-badge span')?.textContent.trim() ?? '?'")
            print(f"{label:11} -> shown={obj_name:12} aiLabel={ai_label:12} conf={conf}")
            await page.click(".result-topbar .icon-btn >> nth=0")
            await page.wait_for_selector(".home-screen", timeout=15000)

        await browser.close()


asyncio.run(main())
