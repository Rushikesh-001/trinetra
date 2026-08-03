"""Quick smoke test for the TriNetra tutorial page."""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1280, "height": 800})
        errors = []
        page.on("console", lambda msg: errors.append(f"console: {msg.text}") if msg.type == "error" else None)
        page.on("pageerror", lambda err: errors.append(f"pageerror: {err}"))

        await page.goto("https://rushikesh-001.github.io/trinetra/tutorial/", wait_until="networkidle")
        await page.wait_for_timeout(1500)

        title = await page.title()
        print(f"Title: {title}")

        checks = {
            "hero title": "How to Build" in title or "TriNetra" in title,
            "nav links": await page.locator(".nav-links a").count() >= 9,
            "hero section": await page.locator(".hero").count() == 1,
            "core cards": await page.locator(".core-card").count() == 3,
            "lang table rows": await page.locator(".lang-table").first.locator("tbody tr").count() == 11,
            "results table rows": await page.locator(".lang-table").nth(1).locator("tbody tr").count() == 8,
            "pipeline steps": await page.locator(".pipe-step").count() == 7,
            "build steps": await page.locator(".step").count() == 11,
            "deep ai section": await page.locator("#deep-ai").count() == 1,
            "results section": await page.locator("#results").count() == 1,
            "faq items": await page.locator(".faq-item").count() >= 6,
            "checklist": await page.locator(".check-item").count() >= 11,
            "privacy cards": await page.locator(".privacy-card").count() == 4,
            "summary cards": await page.locator(".summary-card").count() == 12,
            "footer": await page.locator(".footer").count() == 1,
            "to-top btn": await page.locator("#toTop").count() == 1,
        }
        passed = 0
        for name, ok in checks.items():
            status = "PASS" if ok else "FAIL"
            print(f"  [{status}] {name}")
            passed += bool(ok)

        # Scroll to reveal content and check reveal animations work
        await page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        await page.wait_for_timeout(800)
        visible = await page.evaluate("document.querySelectorAll('.reveal.visible').length")
        print(f"  [{'PASS' if visible > 0 else 'FAIL'}] reveal animations fired ({visible} elements)")

        # Test mobile menu
        await page.set_viewport_size({"width": 390, "height": 844})
        await page.wait_for_timeout(300)
        toggle_visible = await page.locator("#navToggle").is_visible()
        print(f"  [{'PASS' if toggle_visible else 'FAIL'}] mobile toggle visible")
        await page.locator("#navToggle").click()
        await page.wait_for_timeout(300)
        menu_open = await page.evaluate("document.getElementById('navLinks').classList.contains('open')")
        print(f"  [{'PASS' if menu_open else 'FAIL'}] mobile menu opens")

        print(f"\nResult: {passed + (1 if visible > 0 else 0) + (1 if toggle_visible else 0) + (1 if menu_open else 0)} checks")
        print(f"Console errors: {len(errors)}")
        for e in errors[:5]:
            print("  ", e)
        await browser.close()

asyncio.run(main())
