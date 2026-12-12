#!/usr/bin/env python3
"""Genesis v10 independent integrated browser test.
Not executed by steward. Use existing Playwright/Chromium under scoped G1/G2.
No installs, credentials, remote requests or writes outside temporary test data.
Chromium sandbox retained by default; --outer-isolated-no-sandbox is an explicit
fallback ONLY when separately authorized and the outer execution environment is isolated.
"""
import argparse
import json
import hashlib
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--chromium", required=True)
parser.add_argument("--html", default=str(Path(__file__).with_name("Genesis_Euler_Minkowski_v10.html")))
parser.add_argument("--outer-isolated-no-sandbox", action="store_true")
args = parser.parse_args()
html = Path(args.html).read_text(encoding="utf-8")
origin = "http://genesis-v10-test.invalid/"
checks, console, errors, blocked = [], [], [], []

with tempfile.TemporaryDirectory() as temp, sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium, chromium_sandbox=not args.outer_isolated_no_sandbox)
    context = browser.new_context(viewport={"width": 750, "height": 1000}, accept_downloads=True)
    page = context.new_page()
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda e: console.append({"type":e.type, "text":e.text}))
    def serve(route):
        if route.request.url == origin:
            route.fulfill(status=200, content_type="text/html; charset=utf-8", body=html)
        elif route.request.url == origin+"favicon.ico":
            route.fulfill(status=204, body="")
        else:
            blocked.append(route.request.url)
            route.abort()
    context.route("**/*", serve)
    page.goto(origin)
    def action(name, ident=None):
        selector = '[data-action="'+name+'"]'
        if ident is not None: selector += '[data-id="'+str(ident)+'"]'
        page.locator(selector).first.click()
    def load_scenario(name):
        page.locator("#g2scenario").select_option(name)
        action("scenario")
        action("scenario-confirm")
    def read_save():
        return page.evaluate("JSON.parse(localStorage.getItem('genesis-geometry-v10'))")
    assert not page.locator("#g2auto").is_checked()
    assert not page.locator("#g2assist").is_checked()
    assert "Waiting" in page.locator("#g2geostatus").inner_text()
    checks.append("fresh default-off autonomy and geometry")
    # Real authored-action archive with merchant, drummer, surveyor; no manufactured state.
    archive = page.evaluate("""() => {
      const G=GenesisAncestral;
      let s=G.act(G.seed(),{type:"tick",seconds:600});
      s=G.act(s,{type:"assign",region:"river",role:"story",active:false});
      s=G.act(s,{type:"assign",region:"river",role:"merchant",active:true});
      G.validate(s);return JSON.stringify(s);
    }""")
    page.locator("#g2import").set_input_files({"name":"rich.json","mimeType":"application/json","buffer":archive.encode()})
    page.wait_for_function("document.getElementById('g2status').textContent.includes('Archive restored')")
    checks.append("validated actual archive imported")
    page.locator("#g2assist").check()
    action("geometry-apply")
    assert "opt-in" in page.locator("#g2geostatus").inner_text()
    assert not read_save()["policies"]["river"]["enabled"]
    checks.append("geometry toggle does not grant autonomy")
    page.locator("#g2auto").check()
    page.locator("#g2limit").select_option("3")
    action("auto-apply")
    page.wait_for_function("document.getElementById('g2geostatus').textContent.includes('pre-decision sample')", timeout=15000)
    checks.append("actual pre-decision phase sample")
    page.wait_for_function("document.querySelectorAll('#g2geoweights .cell').length >= 2", timeout=15000)
    assert "90°" in page.locator("#g2geoweights").inner_text()
    assert "support" in page.locator("#g2geomean").inner_text()
    checks.append("actual weighted Minkowski composite and support")
    page.wait_for_function("document.getElementById('g2autolog').textContent.includes('Geometry · alignment')", timeout=45000)
    checks.append("geometry-assisted research actually logged")
    for i in range(4):
        action("quadrant", i)
        assert page.locator("#g2geoanalysis").inner_text().strip()
    checks.append("all four quadrature panels render")
    page.locator("#g2geovectors").evaluate("(e)=>e.closest('details').open=true")
    vector = json.loads(page.locator("#g2geovectors").inner_text())
    assert len(vector["X"])==len(vector["velocity"])==len(vector["acceleration"])==193
    checks.append("live 193-dimensional derivatives displayed")
    action("auto-pause")
    assert "Waiting" in page.locator("#g2geostatus").inner_text()
    before = len(read_save()["councilLog"])
    page.wait_for_timeout(6000)
    assert not read_save()["policies"]["river"]["enabled"]
    assert len(read_save()["councilLog"])==before
    checks.append("pause no new council actions or fabricated snapshots")
    with page.expect_download() as pending:
        action("export")
    path = Path(temp)/"save.json"
    pending.value.save_as(path)
    data=path.read_bytes()
    assert page.evaluate("(s)=>GenesisAncestral.validate(s)",json.loads(data))
    checks.append("actual replay-valid archive download")
    page.reload()
    assert page.locator("#g2assist").is_checked()
    assert "Waiting" in page.locator("#g2geostatus").inner_text()
    assert len(read_save()["councilLog"])==before
    checks.append("policy/log persist; analytical history session-only")
    load_scenario("return")
    assert not page.locator("#g2assist").is_checked()
    page.locator('[data-action="detail"]').filter(has_text="Reduced ratio [2:7]").click()
    page.locator("#g2geoancestry").evaluate("(e)=>e.closest('details').open=true")
    assert "Reciprocal" in page.locator("#g2geoancestry").inner_text()
    checks.append("manual advanced ancestry checked return preview")
    layouts={}
    for width in [390,750,1200]:
        page.set_viewport_size({"width":width,"height":1000})
        layout=page.evaluate("""() => ({
          overflow:document.documentElement.scrollWidth>innerWidth,
          panels:[...document.querySelectorAll('#genesis2 .panel')].every(e=>{const r=e.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1})
        })""")
        assert not layout["overflow"] and layout["panels"], layout
        layouts[str(width)]=layout
    checks.append("responsive panels in frame")
    action("reset")
    action("reset-confirm")
    assert read_save()["state"]["ordinal"]==21
    assert "Waiting" in page.locator("#g2geostatus").inner_text()
    checks.append("reset clears geometry mode and history")
    assert not blocked and not errors and not [x for x in console if x["type"]=="error"], (blocked,errors,console)
    checks.append("real-browser console clear and no external requests")
    print(json.dumps({"passed":len(checks),"checks":checks,"download_bytes":len(data),"download_sha256":hashlib.sha256(data).hexdigest(),"layouts":layouts,"console":console,"page_errors":errors,"blocked_requests":blocked},indent=2))
    browser.close()
