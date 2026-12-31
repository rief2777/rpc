/* Report a mistake: copies the current question, then opens an Instagram DM. Nothing is sent automatically. */
(() => {
  const view = $("playView"), stage = $("stage");
  if (!view || !stage) return;

  const box = document.createElement("div");
  box.style.cssText = "margin:16px 0;text-align:center;";
  const link = el("a", "Report a mistake on Instagram", "", box);
  link.id = "reportLink";
  link.href = "https://ig.me/m/riefcourse";
  link.target = "_blank";
  link.rel = "noopener";
  link.style.color = "inherit";
  const note = el("p", "", "muted", box);
  note.setAttribute("role", "status");
  const copy = document.createElement("textarea");
  copy.rows = 5;
  copy.readOnly = true;
  copy.hidden = true;
  copy.style.cssText = "width:100%;box-sizing:border-box;font:inherit;";
  copy.setAttribute("aria-label", "Report text to copy");
  box.append(copy);
  view.append(box);

  const text = node => (node?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 200);
  function message() {
    const question = text(stage.querySelector(".question-main") || stage.querySelector("p.big"));
    return [`Mistake report`, `Activity: ${text($("activeTitle"))}`,
      stage.querySelector("h2") ? `Page: ${text(stage.querySelector("h2"))}` : "",
      question ? `Question: ${question}` : "", `What’s wrong: `].filter(Boolean).join("\n");
  }

  // The link opens by itself; copying happens in the same tap.
  link.addEventListener("click", () => {
    const report = message();
    const manual = () => {
      copy.value = report;
      copy.hidden = false;
      note.textContent = "Copy this text and paste it into your message.";
    };
    copy.hidden = true;
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText(report).then(() => {
      note.textContent = "Question copied. Paste it into the message, then say what’s wrong.";
    }, manual);
  });

  // Clear the message when the screen changes.
  new MutationObserver(() => { note.textContent = ""; copy.hidden = true; }).observe(stage, { childList: true });
})();
