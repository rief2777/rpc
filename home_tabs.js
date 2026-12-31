/* Home tabs: show one kind of activity at a time. Tiles not listed here go under Play. */
(() => {
  const TABS = [["play", "Play"], ["learn", "Learn"], ["speak", "Speak"], ["exams", "Exams"]];
  const HOME = { lessonsBtn: "learn", coachBtn: "speak", pronounceBtn: "speak", ieltsExamBtn: "exams", itpBtn: "exams", ibtBtn: "exams", pteBtn: "exams", ieltsBtn: "inside", writingBtn: "inside" };
  const list = $("gameList");
  if (!list) return;
  let current = "play";
  try { current = sessionStorage.getItem("riefcourse-tab") || "play"; } catch (e) {}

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
    list.querySelectorAll(":scope > li").forEach(li => {
      const tab = li.dataset.lane === "vault" ? "learn" : HOME[li.querySelector("button")?.id] || "play";
      li.hidden = tab !== current;
      li.style.display = li.hidden ? "none" : "";
    });
    buttons.forEach(([key, b]) => {
      const on = key === current;
      b.setAttribute("aria-pressed", on);
      b.className = on ? "primary" : "";
    });
  }

  // The list is rebuilt when players return home, so sort it again each time.
  new MutationObserver(show).observe(list, { childList: true });
  // Daily extras sit below the activities.
  const footer = document.querySelector("#homeView footer");
  ["passportCard", "wotdCard"].forEach(id => { if ($(id) && footer) footer.before($(id)); });
  show();
})();
