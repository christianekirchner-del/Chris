document.querySelectorAll("[data-player]").forEach((button) => {
  const player = document.getElementById(button.dataset.player);
  const error = document.getElementById(player.id + "-error");
  button.addEventListener("click", async () => {
    error.hidden = true;
    button.disabled = true;
    try {
      await player.play();
      player.controls = true;
      button.hidden = true;
    } catch {
      error.textContent = "Die Datei konnte nicht abgespielt werden.";
      error.hidden = false;
    } finally {
      button.disabled = false;
    }
  });
  player.addEventListener("play", () => {
    document.querySelectorAll("video, audio").forEach((other) => {
      if (other !== player) other.pause();
    });
  });
});
