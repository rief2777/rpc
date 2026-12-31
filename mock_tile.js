/* Exams tab tile for the mini reading mock (a separate page, so it has no answer key). */
(window.SPEAKING_TILES ||= []).push({
  id: "mockBtn", lane: "discourse", label: "Mock test", title: "Mini Reading Mock",
  desc: "14 questions, 20 minutes, send to your teacher",
  open: () => { location.href = "mock-reading.html"; }
});
renderHomeList();
