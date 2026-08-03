"""Debug Deep AI — capture the real error thrown by the pipeline."""
import asyncio
from playwright.async_api import async_playwright

BASE = "http://localhost:4173"


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1280, "height": 900})

        logs = []
        page.on("console", lambda m: logs.append(f"[{m.type}] {m.text}"))
        page.on("pageerror", lambda e: logs.append(f"[pageerror] {e}"))

        await page.goto(BASE, wait_until="networkidle")
        await page.wait_for_selector(".home-screen", timeout=15000)

        btn = page.locator(".sample-btn", has_text="Dog")
        await btn.first.click()
        await page.wait_for_selector(".result-screen", timeout=20000)
        await asyncio.sleep(2)

        # Manually invoke deepIdentify in-page to capture the error object
        print("Running in-page deepIdentify...")
        result = await page.evaluate("""
            (async () => {
                const img = new Image();
                img.crossOrigin = 'anonymous';
                const photoUrl = document.querySelector('.ai-vision-frame img')?.src || document.querySelector('.analyzing-photo')?.src;
                await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = photoUrl; });
                try {
                    const mod = await import('/assets/deepAI-DEBUG.js').catch(() => null);
                    // dynamic import from module path won't resolve; use the panel's own logic instead
                    return { note: 'module import attempted', hasPhoto: !!photoUrl };
                } catch (e) {
                    return { err: String(e) };
                }
            })()
        """)
        print("page eval:", result)

        # Instead: click the Deep AI button and capture console logs including errors
        await page.click(".deep-ai-btn")
        print("Waiting 90s for model load attempts...")
        await asyncio.sleep(90)
        state = await page.evaluate("""
            document.querySelector('.deep-ai-note')?.textContent
            || document.querySelector('.deep-ai-answer')?.textContent
            || 'running'
        """)
        print("UI state:", state)

        print("\n--- Console/pageerror logs (last 30) ---")
        for line in logs[-30:]:
            print(line)
        await browser.close()


asyncio.run(main())
