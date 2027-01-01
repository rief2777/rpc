/* Short Indonesian hints under the main instructions. Learners can switch them off. */
(() => {
  const KEY = "riefcourse-hints";
  let on = true;
  try { on = localStorage.getItem(KEY) !== "off"; } catch (e) {}
  const TABS = {
    Play: "Latihan lewat permainan. Belum yakin? Pilih level A1-A2.",
    Learn: "Pelajari aturannya, lalu cek pemahamanmu.",
    Speak: "Latihan bicara. Tidak ada nilai, boleh diulang.",
    Exams: "Persiapan tes: IELTS, TOEFL, dan PTE."
  };
  const SCREENS = {
    "Word Twins": "Cocokkan kata formal dengan kata sehari-hari.",
    "Sentence Rescue": "Pilih kata penghubung yang tepat.",
    "Grammar Drill": "Pilih jawaban, atau cari bagian yang salah.",
    "Survival Trip": "Pilih jawaban yang cocok dengan situasinya.",
    "Form Lab": "Pilih bentuk kata yang tepat.",
    "Tense Lab": "Perhatikan waktu kejadiannya.",
    "Paragraph Desk": "Cari kalimat yang tidak sesuai topik.",
    "Evidence Hunter": "Jawab, lalu pilih kalimat buktinya.",
    "Word Builder": "Susun kata dari huruf yang ada.",
    "Bomb Party": "Ketik kata yang memuat huruf ini sebelum waktu habis.",
    "Writing Studio": "Perbaiki dan susun kalimat.",
    "Gauntlet": "5 babak. Nyawamu dipakai untuk semua babak.",
    "Lesson Library": "Pilih topik, atau cari dengan kotak pencarian.",
    "Speaking Coach": "Dengarkan, rekam suaramu, lalu dengarkan lagi."
  };
  const line = () => {
    const p = document.createElement("p");
    p.lang = "id"; p.className = "muted";
    p.style.cssText = "margin:6px 0;font-size:.92rem;";
    return p;
  };
  const set = (node, text) => { node.textContent = text || ""; node.hidden = !on || !text; };

  const home = line(), play = line();
  const list = $("gameList"), title = $("activeTitle"), stage = $("stage");
  if (!list || !title || !stage) return;
  list.before(home);
  stage.before(play);

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.style.cssText = "font-size:.85rem;padding:4px 10px;";
  home.before(toggle);

  function refresh() {
    const tab = document.querySelector("#homeView [aria-pressed='true']");
    set(home, TABS[tab?.textContent.trim()] || TABS.Play);
    set(play, SCREENS[title.textContent.trim()]);
    toggle.textContent = on ? "Sembunyikan petunjuk" : "Petunjuk Bahasa Indonesia";
  }
  toggle.onclick = () => {
    on = !on;
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (e) {}
    refresh();
  };
  new MutationObserver(refresh).observe(title, { childList: true, characterData: true, subtree: true });
  $("homeView").addEventListener("click", () => setTimeout(refresh));
  refresh();
})();
