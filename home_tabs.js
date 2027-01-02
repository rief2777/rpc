/* Home tabs: show one kind of activity at a time. Tiles not listed here go under Play. */
(() => {
  const TABS = [["play", "Play"], ["learn", "Learn"], ["speak", "Speak"], ["exams", "Exams"]];
  const HOME = { pathBtn: "learn", lessonsBtn: "learn", coachBtn: "speak", pronounceBtn: "speak", ieltsExamBtn: "exams", itpBtn: "exams", ibtBtn: "exams", pteBtn: "exams", mockBtn: "exams", ieltsBtn: "inside", writingBtn: "inside" };
  const list = $("gameList");
  if (!list) return;
  let current = "play";
  let shownTab = null;
  try { current = sessionStorage.getItem("riefcourse-tab") || "play"; } catch (e) {}
  if (!TABS.some(([key]) => key === current)) current = "play";

  const bar = document.createElement("div");
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Activity type");
  bar.style.cssText = "display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:14px 0 8px;";
  const buttons = TABS.map(([key, label]) => {
    const b = btn(label, () => {
      current = key;
      try { sessionStorage.setItem("riefcourse-tab", key); } catch (e) {}
      show();
    }, "", bar);
    b.style.cssText = "padding:10px 4px;min-width:0;";
    return [key, b];
  });
  list.before(bar);

  function show() {
    const tabChanged = shownTab !== null && shownTab !== current;
    list.querySelectorAll(":scope > li").forEach(li => {
      const tab = li.dataset.lane === "vault" ? "learn" : HOME[li.querySelector("button")?.id] || "play";
      const visible = tab === current;
      li.hidden = !visible;
      li.style.display = visible ? "" : "none";

      if (visible && tabChanged) {
        li.classList.remove("rpc-enter");
        void li.offsetWidth;
        li.classList.add("rpc-enter");
      } else {
        li.classList.remove("rpc-enter");
      }
    });
    buttons.forEach(([key, b]) => {
      const on = key === current;
      b.setAttribute("aria-pressed", on);
      b.className = on ? "primary" : "";
    });
    shownTab = current;
  }

  // The list is rebuilt when players return home, so sort it again each time.
  new MutationObserver(show).observe(list, { childList: true });
  show();
})();