(() => {
  const ticker = document.querySelector(".ticker");
  const track = ticker?.querySelector(".ticker-track");
  if (!ticker || !track || track.dataset.loopReady === "true") return;
  const sequence = track.innerHTML;
  const build = () => {
    const viewportWidth = ticker.clientWidth;
    track.innerHTML = "";
    track.style.animation = "none";
    const first = document.createElement("div");
    first.className = "ticker-group";
    first.innerHTML = sequence;
    track.appendChild(first);
    // Repeat the sequence inside each group until one group is at least as
    // wide as the viewport. Two equal groups make the -50% loop seamless.
    let guard = 0;
    while (first.scrollWidth < viewportWidth + 80 && guard < 20) {
      first.insertAdjacentHTML("beforeend", sequence);
      guard++;
    }
    const second = first.cloneNode(true);
    second.setAttribute("aria-hidden", "true");
    track.appendChild(second);
    track.dataset.loopReady = "true";
    track.style.animation = "";
  };
  build();
  let resizeFrame;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      track.dataset.loopReady = "false";
      build();
    });
  });
})();
