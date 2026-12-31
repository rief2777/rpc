"""Health check: run with  python health_check.py  from the repo folder."""
import pathlib, re, subprocess, sys, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).parent
problems = []

# 1. Every script parses, and every file the page asks for exists.
for js in sorted(root.glob("*.js")):
    if subprocess.run(["node", "--check", str(js)], capture_output=True).returncode:
        problems.append(f"{js.name}: broken or cut off (syntax error)")
html = (root / "index.html").read_text(encoding="utf-8")
for ref in re.findall(r'(?:src|href)="([^"#:]+\.(?:js|css|mp3))(?:\?[^"]*)?"', html):
    if not (root / ref).exists():
        problems.append(f"index.html asks for {ref}, which is missing")

# 2. Open the site on a phone-sized screen and visit every game and lesson.
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(root)))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"

with sync_playwright() as p:
    page = p.chromium.launch().new_page(viewport={"width": 375, "height": 740})
    where = "home"
    page.on("pageerror", lambda e: problems.append(f"{where}: script error: {e}"))
    page.on("response", lambda r: r.status >= 400 and problems.append(f"{where}: cannot load {r.url.split('/')[-1]}"))
    try:
        page.goto(url)
        page.wait_for_selector("#gameList li", state="attached", timeout=15000)
        games = page.locator("#gameList li").count()
        for i in range(games):
            page.goto(url)
            button = page.locator("#gameList li button").nth(i)
            where = button.text_content().strip()[:40]
            button.evaluate("b => b.click()")  # works on any home tab
            try:
                page.wait_for_timeout(500)  # some tiles open a separate page
                page.wait_for_selector("#stage button, body > #app button", timeout=30000)
            except Exception:
                problems.append(f"{where}: opened but showed nothing to tap")

        # 3. Content rules for multiple-choice questions.
        where = "question data"
        problems.extend(page.evaluate("""() => {
          const out = [];
          for (const [bank, list] of Object.entries(window.GAME_DATA || {})) {
            if (!Array.isArray(list)) continue;
            for (const q of list) {
              const options = q.options || q.opts, answer = q.answer || q.ans;
              if (!options || !answer) continue;
              const name = `${bank}: "${(q.prompt || q.q || q.task || "").slice(0, 50)}"`;
              if (!options.includes(answer)) out.push(name + " has no correct option");
              if (new Set(options).size !== options.length) out.push(name + " repeats an option");
            }
          }
          return out;
        }"""))

        where = "lessons"
        page.goto(url)
        codes = page.evaluate("Object.values(window.LESSON_BANK || {}).map(l => [l.title, !!(l.rule && l.example && l.example.fix && l.example.trap)])")
        problems.extend(f"lesson '{title}' is missing a rule or example" for title, ok in codes if not ok)
        page.eval_on_selector("#lessonsBtn", "b => b.click()")
        page.fill("#stage input", "a")
        for i in range(page.locator("#stage input + div button").count()):
            page.goto(url)
            page.eval_on_selector("#lessonsBtn", "b => b.click()")
            page.fill("#stage input", "a")
            item = page.locator("#stage input + div button").nth(i)
            where = "lesson " + item.inner_text()
            item.click()
        print(f"Checked {games} games and {len(codes)} lessons.")
    except Exception as e:
        problems.append(f"{where}: check could not continue: {str(e).splitlines()[0]}")

server.shutdown()
print("\n".join(dict.fromkeys(problems)) if problems else "All healthy.")
sys.exit(1 if problems else 0)
