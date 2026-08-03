"""Verify every sample's 3D model programmatically: sits on ground (minY≈0),
has valid meshes/materials, no console errors."""
import asyncio
from playwright.async_api import async_playwright

BASE = "http://localhost:4173"

SAMPLES = ["Banana", "Bottle", "Chair", "Cup", "Cell Phone", "Book", "Dog", "Cat",
           "Apple", "Orange", "Laptop", "TV", "Remote", "Scissors"]

failures = []


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1280, "height": 900})

        console_errors = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: console_errors.append(str(e)))

        await page.goto(BASE, wait_until="networkidle")
        await page.wait_for_selector(".home-screen", timeout=15000)

        for label in SAMPLES:
            try:
                btn = page.locator(".sample-btn", has_text=label)
                if await btn.count() == 0:
                    failures.append(f"{label}: sample button not found")
                    continue
                await btn.first.click()
                await page.wait_for_selector(".result-screen", timeout=20000)
                # wait for the debug hook to be populated
                stats = None
                for _ in range(30):
                    stats = await page.evaluate("window.__triNetra3D ?? null")
                    if stats:
                        break
                    await asyncio.sleep(0.2)
                if not stats:
                    failures.append(f"{label}: 3D hook never populated")
                    continue

                minY = stats.get("minY", 1)
                maxY = stats.get("maxY", 0)
                meshes = stats.get("meshCount", 0)
                mats = stats.get("materialTypes", [])
                shape = stats.get("shape", "?")
                height = maxY - minY

                issues = []
                if abs(minY) > 0.05:
                    issues.append(f"floats (minY={minY:.3f})")
                if height < 0.3:
                    issues.append(f"too small (h={height:.2f})")
                if meshes < 1:
                    issues.append("no meshes")
                if not mats:
                    issues.append("no materials")

                status = "OK" if not issues else "FAIL"
                print(f"{status:4} {label:11} shape={shape:11} meshes={meshes:2} h={height:.2f} minY={minY:.3f} mats={','.join(mats)}")
                if issues:
                    failures.append(f"{label}: {'; '.join(issues)}")

                await page.click(".result-topbar .icon-btn >> nth=0")
                await page.wait_for_selector(".home-screen", timeout=15000)
            except Exception as e:
                failures.append(f"{label}: exception {e}")

        await browser.close()

    print("\n=== 3D MODEL VERIFICATION ===")
    if console_errors:
        print("CONSOLE ERRORS:")
        for e in console_errors[:10]:
            print(" -", e)
        failures.append(f"{len(console_errors)} console error(s)")
    if failures:
        print("FAILURES:")
        for f in failures:
            print(" -", f)
        print(f"RESULT: {len(SAMPLES) - len([f for f in failures if 'not found' in f or 'exception' in f])}/{len(SAMPLES)} passed")
    else:
        print(f"RESULT: ALL {len(SAMPLES)} SHAPES PASS")


asyncio.run(main())
