let sfxMuted = false;
try { sfxMuted = localStorage.getItem("riefcourse-mute") === "1"; } catch (e) {}

function updateSfxLabel() {
  if ($("sfxBtn")) {
    $("sfxBtn").innerHTML = sfxMuted
      ? `${window.ICONS.volumeOff || ""}<span>SFX Off</span>`
      : `${window.ICONS.volume || ""}<span>SFX On</span>`;
  }
}

if ($("sfxBtn")) {
  $("sfxBtn").onclick = () => {
    sfxMuted = !sfxMuted;
    if (window.sfxSetMuted) window.sfxSetMuted(sfxMuted);
    try { localStorage.setItem("riefcourse-mute", sfxMuted ? "1" : "0"); } catch (e) {}
    updateSfxLabel();
    sfx("click");
  };
}
updateSfxLabel();