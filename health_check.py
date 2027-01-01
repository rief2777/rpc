"""Health check: run with python health_check.py from the repo folder."""

import pathlib
import re
import subprocess
import sys
import threading
import functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).parent
problems = []
warnings = []

# 1. Check JavaScript syntax and local assets.
for js in sorted(root.glob("*.js")):
    result = subprocess.run(
        ["node", "--check", str(js)],
        capture_output=True,
        text=True
    )

    if result.returncode:
        problems.append(
            f"{js.name}: JavaScript syntax error: {result.stderr.strip()}"
        )

html = (root / "index.html").read_text(encoding="utf-8")

for ref in re.findall(
    r'(?:src|href)="([^"#:]+\.(?:js|css|mp3))(?:\?[^\"]*)?"',
    html
):
    if not (root / ref).exists():
        problems.append(
            f"index.html references missing asset: {ref}"
        )


# 2. Serve the site locally.
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(
    ("127.0.0.1", 0),
    functools.partial(Quiet, directory=str(root))
)

threading.Thread(
    target=server.serve_forever,
    daemon=True
).start()

url = f"http://127.0.0.1:{server.server_port}/"

try:
    with sync_playwright() as p:
        browser = p.chromium.launch()

        try:
            page = browser.new_page(
                viewport={"width": 375, "height": 740}
            )

            where = "home"

            page.on(
                "pageerror",
                lambda error: problems.append(
                    f"{where}: browser error: {error}"
                )
            )

            page.on(
                "response",
                lambda response: problems.append(
                    f"{where}: failed request "
                    f"({response.status}): {response.url}"
                ) if response.status >= 400 else None
            )

            page.goto(url, wait_until="networkidle")

            page.wait_for_selector(
                "#gameList li",
                state="attached",
                timeout=15000
            )

            # 3. Open every game tile.
            game_count = page.locator("#gameList li").count()

            for i in range(game_count):
                page.goto(
                    url,
                    wait_until="domcontentloaded"
                )

                tile = page.locator(
                    "#gameList li button"
                ).nth(i)

                if tile.count() == 0:
                    problems.append(
                        f"Game tile {i + 1}: "
                        "no clickable button found"
                    )
                    continue

                name = (
                    tile.text_content() or f"Game {i + 1}"
                ).strip()[:60]

                where = name

                tile.evaluate(
                    "(button) => button.click()"
                )

                try:
                    page.wait_for_selector(
                        "#stage button, #app button",
                        timeout=20000
                    )
                except Exception:
                    problems.append(
                        f"{name}: opened but no playable "
                        "button appeared"
                    )

            # 4. Validate question-bank structure.
            where = "question data"

            report = page.evaluate("""() => {
                const errors = [];
                const warnings = [];

                const allowedLevels = new Set([
                    "A1", "A2", "B1", "B2", "C1", "C2",
                    "A1-A2", "B1-B2", "C1-C2", "mixed"
                ]);

                const seen = new Map();

                for (
                    const [bank, list]
                    of Object.entries(window.GAME_DATA || {})
                ) {
                    if (!Array.isArray(list)) continue;
                    // Letter pairs and writing tasks are not multiple-choice questions.
                    if (bank === "bombParty" || bank === "fixBuild") continue;

                    for (let i = 0; i < list.length; i++) {
                        const q = list[i];

                        // Word Twins and some legacy banks
                        // use positional arrays.
                        if (Array.isArray(q)) {
                            if (
                                q.length < 2 ||
                                !q[0] ||
                                !q[1]
                            ) {
                                errors.push(
                                    bank + "[" + i +
                                    "] has incomplete array data"
                                );
                            }
                            continue;
                        }

                        if (!q || typeof q !== "object") {
                            errors.push(
                                bank + "[" + i +
                                "] is not a question object"
                            );
                            continue;
                        }

                        const prompt = String(
                            q.prompt || q.q || q.task || ""
                        ).trim();

                        const options = q.options || q.opts;

                        const answer =
                            q.answer ??
                            q.ans ??
                            (
                                Array.isArray(options) &&
                                Number.isInteger(q.correctOptionIndex)
                                    ? options[q.correctOptionIndex]
                                    : null
                            );

                        const label =
                            bank + "[" + i + "] " +
                            JSON.stringify(prompt.slice(0, 75));

                        if (!prompt && !q.sentences) {
                            errors.push(
                                label +
                                " has no prompt or reading text"
                            );
                        }

                        if (options !== undefined) {
                            if (
                                !Array.isArray(options) ||
                                options.length < 2
                            ) {
                                errors.push(
                                    label +
                                    " has fewer than two answer options"
                                );
                            } else {
                                const clean = options.map(
                                    x => String(x)
                                        .trim()
                                        .toLowerCase()
                                );

                                if (clean.some(x => !x)) {
                                    errors.push(
                                        label + " has a blank option"
                                    );
                                }

                                if (
                                    new Set(clean).size !==
                                    clean.length
                                ) {
                                    errors.push(
                                        label + " repeats an option"
                                    );
                                }

                                if (
                                    answer === null ||
                                    answer === undefined ||
                                    String(answer).trim() === ""
                                ) {
                                    errors.push(
                                        label + " has options but no declared answer"
                                    );
                                } else {
                                    const answerMatches = options.filter(
                                        option =>
                                            String(option).trim() ===
                                            String(answer).trim()
                                    ).length;

                                    if (answerMatches !== 1) {
                                        errors.push(
                                            label +
                                            " answer must match exactly one option"
                                        );
                                    }
                                }
                            }
                        }

                        if (
                            q.correctOptionIndex !== undefined &&
                            (
                                !Array.isArray(options) ||
                                !Number.isInteger(
                                    q.correctOptionIndex
                                ) ||
                                q.correctOptionIndex < 0 ||
                                q.correctOptionIndex >= options.length
                            )
                        ) {
                            errors.push(
                                label +
                                " has an invalid correctOptionIndex"
                            );
                        }

                        if (
                            options !== undefined &&
                            !q.level
                        ) {
                            warnings.push(
                                label + " has answer options but no level tag"
                            );
                        }

                        if (
                            q.level &&
                            !allowedLevels.has(q.level)
                        ) {
                            warnings.push(
                                label +
                                " has an unfamiliar level tag: " +
                                q.level
                            );
                        }

                        // Detect repeated prompts.
                        if (prompt) {
                            const key = prompt
                                .replace(/\\s+/g, " ")
                                .toLowerCase();

                            if (seen.has(key)) {
                                warnings.push(
                                    "Possible duplicate prompt in " +
                                    bank + " and " +
                                    seen.get(key) + ": " +
                                    prompt.slice(0, 65)
                                );
                            } else {
                                seen.set(key, bank);
                            }
                        }

                        if (
                            options &&
                            answer &&
                            !q.why &&
                            !q.explanation &&
                            !q.receipt
                        ) {
                            warnings.push(
                                label + " has no explanation"
                            );
                        }
                    }
                }

                return { errors, warnings };
            }""")

            problems.extend(report["errors"])
            warnings.extend(report["warnings"])

            # 5. Check lesson records.
            where = "lessons"

            lessons = page.evaluate("""() => {
                return Object.entries(
                    window.LESSON_BANK || {}
                ).map(([code, lesson]) => ({
                    code,
                    title: lesson.title || code,
                    complete: !!(
                        lesson.rule &&
                        lesson.example &&
                        lesson.example.fix &&
                        lesson.example.trap
                    )
                }));
            }""")

            for lesson in lessons:
                if not lesson["complete"]:
                    problems.append(
                        f"Lesson {lesson['code']} "
                        f"({lesson['title']}) is missing "
                        "a rule or example"
                    )

            # 6. Check lesson navigation.
            page.goto(
                url,
                wait_until="domcontentloaded"
            )

            page.locator("#lessonsBtn").evaluate("(b) => b.click()")
            page.locator("#stage input").fill("a")

            lesson_count = page.locator(
                "#stage input + div button"
            ).count()

            for i in range(lesson_count):
                page.goto(
                    url,
                    wait_until="domcontentloaded"
                )

                page.locator("#lessonsBtn").evaluate("(b) => b.click()")
                page.locator("#stage input").fill("a")

                button = page.locator(
                    "#stage input + div button"
                ).nth(i)

                title = button.inner_text().strip()
                where = "Lesson " + title

                button.click()

                try:
                    page.wait_for_selector(
                        "#stage",
                        timeout=5000
                    )
                except Exception:
                    problems.append(
                        where + ": did not open"
                    )

            print(
                f"Checked {game_count} games, "
                f"{len(lessons)} lessons and "
                "question-bank structure."
            )

        finally:
            browser.close()

finally:
    server.shutdown()
    server.server_close()


# 7. Print warnings and errors.
for warning in dict.fromkeys(warnings):
    print("WARNING: " + warning)

if problems:
    print(
        "\n".join(dict.fromkeys(problems))
    )
    sys.exit(1)

print("No structural or navigation errors detected.")
sys.exit(0)