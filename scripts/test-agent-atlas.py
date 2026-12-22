"""Read-only browser acceptance checks for the real static AI-agent article.

Usage: python3 scripts/test-agent-atlas.py <site-base-url>
Requires Python playwright and an installed Chromium. No source agents are run.
"""
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

base = sys.argv[1].rstrip("/")
slug = "30-ai-agent-projects-interactive-atlas"
title = "30 AI Agent Projects: Explore the Architectures Before You Build"

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path="/usr/bin/chromium", headless=True, args=["--no-sandbox"])
    context = browser.new_context(viewport={"width": 1440, "height": 1000}, permissions=["clipboard-read", "clipboard-write"])
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    media_requests = []
    page.on("request", lambda request: media_requests.append(request.url) if ".mp4" in request.url else None)
    page.goto(base + "/", wait_until="networkidle")
    expect(page.get_by_role("heading", name=title, exact=True)).to_be_visible()
    page.get_by_role("button", name="Search articles", exact=True).click()
    page.get_by_role("textbox", name="Search query").fill("30 AI Agent")
    search_dialog = page.get_by_role("dialog", name="Search articles")
    expect(search_dialog.get_by_text("1 result", exact=True)).to_be_visible()
    search_dialog.get_by_role("link", name=title).click()
    expect(page.get_by_role("heading", level=1, name=title, exact=True)).to_be_visible()
    page.wait_for_load_state("networkidle")
    atlas = page.locator("#agent-atlas")
    expect(atlas.get_by_role("heading", name="Explore the 30-agent atlas", exact=True)).to_be_visible()
    atlas.scroll_into_view_if_needed()
    assert atlas.locator("video").count() == 1
    assert atlas.locator("video").evaluate("video => video.paused && !video.autoplay && video.preload === 'none'")
    assert not media_requests, "An animation loaded before the reader pressed play"
    atlas.get_by_role("button", name="Enlarge diagram", exact=True).click()
    initial_diagram_dialog = page.get_by_role("dialog")
    expect(initial_diagram_dialog.get_by_role("link", name="Open full-size diagram", exact=True)).to_be_visible()
    page.keyboard.press("Escape")
    expect(initial_diagram_dialog).not_to_be_visible()
    assert not media_requests, "Static enlargement loaded an unplayed animation"
    expect(atlas.locator(".agent-atlas-project-list > li")).to_have_count(30)
    assert len(atlas.locator("select").all()) == 2
    family_select = atlas.locator("select").filter(has=page.locator('option[value="A"]'))
    verdict_select = atlas.locator("select").filter(has=page.locator('option[value="ahead"]'))
    assert family_select.locator("option").count() == 9
    behind_bar = atlas.get_by_role("button", name=re.compile(r"^Behind: 1 of 30 architectures"))
    behind_bar.click()
    expect(behind_bar).to_have_attribute("aria-pressed", "true")
    expect(atlas.locator(".agent-atlas-project-list > li")).to_have_count(1)
    expect(atlas.get_by_role("heading", name="Executor With an Advisor Model", exact=True)).to_be_visible()
    behind_bar.focus()
    page.keyboard.press("Enter")
    expect(behind_bar).to_have_attribute("aria-pressed", "false")
    expect(atlas.locator(".agent-atlas-project-list > li")).to_have_count(30)
    for label, count in [("Ahead", 10), ("Same result", 13), ("Trade-off", 6), ("Behind", 1)]:
        bar = atlas.get_by_role("button", name=re.compile(f"^{re.escape(label)}: {count} of 30 architectures"))
        expect(bar).to_have_count(1)
        width = bar.locator(".agent-atlas-bar-fill").evaluate("element => parseFloat(element.style.width)")
        assert abs(width - count / 30 * 100) < 0.01
    search = atlas.get_by_label("Search agent projects", exact=True)
    search.fill("BANKING77")
    expect(atlas.get_by_text("Intent Router With a Confidence Cascade", exact=True).last).to_be_visible()
    search.fill("no-matching-project-xyz")
    expect(atlas.locator("video")).to_have_count(0)
    atlas.get_by_role("button", name="Reset filters", exact=True).first.click()
    expect(atlas.locator("video")).to_have_count(1)
    family_select.select_option("G")
    expect(atlas.get_by_text("Prompt Injection Isolation", exact=True).last).to_be_visible()
    verdict_select.select_option("ahead")
    expect(atlas.get_by_text("Human Approval Gateway With Checkpoints", exact=True).last).to_be_visible()
    search.fill("policy")
    expect(atlas.get_by_text("Guardrail That Reads the Policy", exact=True).last).to_be_visible()
    atlas.get_by_role("button", name="Reset filters", exact=True).click()
    atlas.get_by_role("button", name="Next project", exact=True).click()
    expect(atlas.get_by_text("Prompt Chain With Arithmetic Gates", exact=True).last).to_be_visible()
    atlas.get_by_role("button", name="Previous project", exact=True).click()
    expect(atlas.get_by_text("Intent Router With a Confidence Cascade", exact=True).last).to_be_visible()
    atlas.get_by_role("button", name="Play animation", exact=True).click()
    expect(atlas.get_by_role("button", name="Pause animation", exact=True)).to_be_visible()
    page.wait_for_function("document.querySelector('#agent-atlas video').currentTime > 0")
    assert not atlas.locator("video").evaluate("video => video.paused")
    atlas.get_by_role("button", name="Pause animation", exact=True).click()
    assert atlas.locator("video").evaluate("video => video.paused")
    requested_media = {Path(urlsplit(url).path).name for url in media_requests}
    selected_media = Path(urlsplit(atlas.locator("video").get_attribute("src")).path).name
    assert requested_media == {selected_media}, f"Unplayed video files loaded: {requested_media}"
    atlas.get_by_role("button", name="Enlarge diagram", exact=True).click()
    diagram_dialog = page.get_by_role("dialog")
    expect(diagram_dialog).to_be_visible()
    expect(diagram_dialog.get_by_role("link", name="Open full-size diagram", exact=True)).to_be_visible()
    assert diagram_dialog.locator("img").evaluate("image => image.complete && image.naturalWidth === 1280")
    page.keyboard.press("Escape")
    expect(diagram_dialog).not_to_be_visible()
    expect(atlas.get_by_role("button", name="Enlarge diagram", exact=True)).to_be_focused()
    assert page.locator('a[href*="ad3c4eff6407"]').count() >= 1
    assert page.locator('a[href*="FareedKhan-dev/thirty-agents"]').count() >= 4
    page.get_by_role("button", name="Copy prompt", exact=True).click()
    expect(page.get_by_role("button", name="Copy prompt", exact=True)).to_have_text("Copied")
    assert "Help me plan a supervised baseline-versus-agent experiment" in page.evaluate("navigator.clipboard.readText()")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), "Desktop overflow"
    assert page.evaluate("Array.from(document.images).every(image => image.complete && image.naturalWidth > 0)"), "Broken image"
    atlas.scroll_into_view_if_needed()
    screenshot_dir = Path("/tmp/agent-atlas-checks") / ("pages" if base.endswith("/dr-vickis-tech-talk") else "preview")
    screenshot_dir.mkdir(parents=True, exist_ok=True)
    page.screenshot(path=str(screenshot_dir / "desktop.png"))
    feed_response = context.request.get(base + "/rss.xml")
    assert feed_response.status == 200
    items = ET.fromstring(feed_response.text()).findall("./channel/item")
    assert len(items) == 14 and items[0].findtext("title") == title
    assert slug in items[0].findtext("link")
    manifest = context.request.get(base + "/manus-routes.json").json()
    assert any(route["path"] == "/post/:slug" for route in manifest["routes"])
    page.set_viewport_size({"width": 390, "height": 844})
    page.emulate_media(reduced_motion="reduce")
    page.goto(base + "/post/" + slug + "/", wait_until="networkidle")
    expect(page.get_by_role("heading", level=1, name=title, exact=True)).to_be_visible()
    atlas = page.locator("#agent-atlas")
    atlas.scroll_into_view_if_needed()
    assert atlas.locator("video").evaluate("video => video.paused && !video.autoplay")
    expect(atlas.get_by_text("Reduced motion is enabled. The diagram stays still unless you choose to play it.", exact=True)).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), "Mobile overflow"
    assert page.evaluate("Array.from(document.images).every(image => image.complete && image.naturalWidth > 0)"), "Broken mobile image"
    family_select = atlas.locator("select").filter(has=page.locator('option[value="H"]'))
    family_select.select_option("H")
    expect(atlas.get_by_text("Root Cause Hypothesis Tree", exact=True).last).to_be_visible()
    atlas.get_by_role("button", name="Next project", exact=True).click()
    expect(atlas.get_by_text("Scheduled Watch With Saved State", exact=True).last).to_be_visible()
    expect(atlas.get_by_role("button", name="Next project", exact=True)).to_be_disabled()
    assert atlas.locator("video").evaluate("video => video.paused")
    page.screenshot(path=str(screenshot_dir / "mobile.png"))
    page.get_by_role("button", name="Toggle navigation").click()
    expect(page.get_by_role("navigation", name="Mobile navigation")).to_be_visible()
    page.get_by_role("button", name="Toggle navigation").click()
    assert not errors, errors
    print(json.dumps({"base": base, "rss_items": len(items), "checks": ["featured card", "site search", "direct routes", "eight family parts", "combined source filters", "empty-state reset", "project navigation", "paused-by-default video", "real play/pause", "source diagram enlargement and focus restoration", "source links", "copy prompt", "desktop/mobile layout", "reduced-motion default", "last project and navigation edge", "RSS", "route manifest", "no JavaScript errors"]}, indent=2))
    browser.close()
