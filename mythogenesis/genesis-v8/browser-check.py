#!/usr/bin/env python3
"""Independent integrated-browser smoke recipe. Requires preinstalled Playwright and Chromium.
Run only after fresh scoped review authorization. No network or installs.
This script was supplied, not executed against the standalone by the steward.
"""
import argparse
import hashlib
import json
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--chromium", required=True, help="Path to already-installed Chromium")
parser.add_argument("--html", default=str(Path(__file__).with_name("Genesis_Illuminated_v8.html")))
args = parser.parse_args()
html = Path(args.html).read_text(encoding="utf-8")
errors, console, checks = [], [], []
origin = "http://genesis-test.invalid/"

with tempfile.TemporaryDirectory() as td, sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium, args=["--no-sandbox", "--disable-dev-shm-usage"])
    context = browser.new_context(viewport={"width": 750, "height": 1000}, accept_downloads=True, reduced_motion="no-preference")
    page = context.new_page()
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda event: console.append({"type": event.type, "text": event.text}))
    def serve(route):
        if route.request.url == origin:
            route.fulfill(status=200, content_type="text/html; charset=utf-8", body=html)
        elif route.request.url == origin + "favicon.ico":
            route.fulfill(status=204, body="")
        else:
            route.abort()
    context.route("**/*", serve)
    page.goto(origin)
    page.locator("#g2lab").wait_for()
    assert page.locator("#g2preview").inner_text().startswith("Held:")
    checks.append("fresh held state")
    # Build a legitimate archive with engine actions, not state injection.
    archive = page.evaluate("""() => {
      const G=GenesisAncestral; let s=G.seed();
      const act=e=>{s=G.act(s,e)};
      act({type:"tick",seconds:600});
      act({type:"assign",region:"river",role:"story",active:false});
      act({type:"assign",region:"river",role:"merchant",active:true});
      for(const name of ["Counting","Pairing","Ratio","Scaling"]){
        act({type:"research",region:"river",name});
        act({type:"tick",seconds:G.RECIPES.find(q=>q[0]===name)[5]});
      }
      act({type:"research",region:"river",name:"Rhythm"});
      act({type:"tick",seconds:13});
      G.validate(s);return JSON.stringify(s);
    }""")
    page.locator("#g2import").set_input_files({"name":"developed.json","mimeType":"application/json","buffer":archive.encode("utf-8")})
    page.wait_for_function("document.getElementById('g2livingnotice').textContent.includes('Rhythm')", timeout=15000)
    checks.append("validated archive import and actual discovery notice")
    den = page.locator("#g2param1")
    den.click()
    page.keyboard.type("7")
    assert den.input_value() == "7"
    assert "Reduced ratio [2:7]" in page.locator("#g2preview").inner_text()
    checks.append("append regression: 3 replaced with 7 and live witness")
    page.locator('[data-action="synthesis"]').click()
    assert page.locator("#g2queuefeedback").inner_text().startswith("Queued: Reduced ratio [2:7]")
    assert "Reduced ratio [2:7]" in page.locator("#g2jobs").inner_text()
    checks.append("immediate fill and queue registers real job")
    page.locator('[data-action="synthesis"]').click()
    assert page.locator("#g2queuefeedback").inner_text().startswith("Held:")
    checks.append("duplicate queue reports explicit rejection")
    guide = page.locator("#g2guide").inner_text()
    assert "Residue" in guide and "Periodicity" in guide
    checks.append("Residue remains visible after Scaling")
    with page.expect_download() as pending:
        page.locator('[data-action="export"]').click()
    download = pending.value
    dest = Path(td) / "save.json"
    download.save_as(dest)
    data = dest.read_bytes()
    assert page.evaluate("(s)=>GenesisAncestral.validate(s)",json.loads(data))
    assert f"{len(data):,} bytes prepared" in page.locator("#g2status").inner_text()
    checks.append("actual full-game JSON download and validation")
    page.reload()
    page.wait_for_function("document.getElementById('g2livingnotice').textContent.includes('Rhythm')", timeout=15000)
    checks.append("chronicle survives native reload")
    scene = page.locator("#g2landscape")
    page.wait_for_timeout(300)
    before = scene.screenshot()
    page.wait_for_timeout(650)
    assert before != scene.screenshot()
    page.locator("#g2motion").click()
    page.wait_for_timeout(150)
    paused = scene.screenshot()
    page.wait_for_timeout(650)
    assert paused == scene.screenshot()
    assert page.locator(".v8-halo").evaluate("(e)=>getComputedStyle(e).animationName") == "none"
    checks.append("actual full-game halo pixel motion stops")
    page.locator("#g2motion").click()
    page.wait_for_timeout(200)
    before = scene.screenshot()
    page.wait_for_timeout(650)
    assert before != scene.screenshot()
    checks.append("motion resumes")
    page.emulate_media(reduced_motion="reduce")
    assert page.locator(".v8-halo").evaluate("(e)=>getComputedStyle(e).animationName") == "none"
    checks.append("OS reduced motion")
    layouts = {}
    for width, expected in [(390,1),(750,2),(1200,3)]:
        page.set_viewport_size({"width":width,"height":1000})
        result = page.evaluate("""() => ({
            columns:getComputedStyle(document.querySelector(".v8-labs")).gridTemplateColumns.split(" ").length,
            overflow:document.documentElement.scrollWidth>innerWidth,
            panelsInFrame:[...document.querySelectorAll("#genesis2 .panel")].every(e=>{const r=e.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1})
        })""")
        assert result["columns"] == expected and not result["overflow"] and result["panelsInFrame"], result
        layouts[str(width)] = result
    checks.append("full-game responsive panels within frame")
    assert not errors and not [x for x in console if x["type"]=="error"], (errors,console)
    checks.append("full-game console clear")
    print(json.dumps({"passed":len(checks),"checks":checks,"download_bytes":len(data),
        "download_sha256":hashlib.sha256(data).hexdigest(),"console":console,"page_errors":errors,"layouts":layouts},indent=2))
    browser.close()
