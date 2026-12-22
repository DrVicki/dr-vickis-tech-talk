"""Read-only checks for the SkillSphere learning link; no account actions.
Usage: python3 scripts/test-skillsphere-link.py <site-base-url>
"""
import json
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

base = sys.argv[1].rstrip("/")
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path="/usr/bin/chromium", headless=True, args=["--no-sandbox"])
    page = browser.new_page(viewport={"width": 1440, "height": 1000})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    for width, height in [(1440, 1000), (390, 844)]:
        page.set_viewport_size({"width": width, "height": height})
        page.goto(base + "/", wait_until="networkidle")
        callout = page.locator("#skillsphere")
        expect(callout.get_by_role("heading", name="SkillSphere Workforce Skills Development", exact=True)).to_be_visible()
        cta = callout.get_by_role("link", name=re.compile(r"^Visit SkillSphere"))
        expect(cta).to_have_attribute("href", "https://myskillsphere.com/")
        expect(cta).to_have_attribute("target", "_blank")
        assert set(cta.get_attribute("rel").split()) >= {"noopener", "noreferrer"}
        expect(cta).to_have_accessible_name("Visit SkillSphere (opens in a new tab)")
        expect(page.locator('footer a[href="https://myskillsphere.com/"]')).to_have_count(1)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"Overflow at {width}px"
        callout.scroll_into_view_if_needed()
        screenshot = Path("/tmp/skillsphere-link-checks")
        screenshot.mkdir(exist_ok=True)
        page.screenshot(path=str(screenshot / f"home-{width}.png"))
        if width == 1440:
            cta.focus()
            with page.expect_popup() as popup_info:
                page.keyboard.press("Enter")
            popup = popup_info.value
            popup.wait_for_url(re.compile(r"^https://myskillsphere\.com/"))
            assert popup.evaluate("window.opener === null"), "The external site retained an opener"
            popup.close()
            assert page.url.rstrip("/") == base
            expect(page.get_by_role("navigation", name="Primary navigation")).to_be_visible()
        else:
            page.get_by_role("button", name="Toggle navigation").click()
            expect(page.get_by_role("navigation", name="Mobile navigation")).to_be_visible()
            page.get_by_role("button", name="Toggle navigation").click()
        page.goto(base + "/post/30-ai-agent-projects-interactive-atlas/", wait_until="networkidle")
        footer_link = page.locator('footer a[href="https://myskillsphere.com/"]')
        expect(footer_link).to_have_count(1)
        expect(footer_link).to_have_attribute("target", "_blank")
        expect(footer_link).to_contain_text("SkillSphere Workforce Skills Development")
        assert page.locator('a[href^="https://myskillsphere.com/blog/"]').count() == 0
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"Article overflow at {width}px"
    assert not errors, errors
    print(json.dumps({"base": base, "checks": ["visible homepage callout", "exact SkillSphere URL", "safe new-tab attributes", "accessible new-tab wording", "keyboard opens destination", "original blog tab preserved", "site-wide article footer", "desktop/mobile layout", "navigation unchanged", "no retired source-post links", "no JavaScript errors"]}, indent=2))
    browser.close()
