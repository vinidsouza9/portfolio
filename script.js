// Light and dark mode button, and the scroll progress bar. The page starts dark for everyone, then remembers the visitor's choice.
(() => {
  // If this script runs twice on one page, a click would switch the theme and switch it straight back.
  if (window.themeButtonReady) return;
  window.themeButtonReady = true;

  const root = document.documentElement;

  function isDark() {
    return root.dataset.mode !== "light";
  }

  function updateButton() {
    const button = document.getElementById("theme");
    if (!button) return;
    const dark = isDark();
    button.querySelector("use").setAttribute("href", dark ? "#sun" : "#moon");
    button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }

  // Listening on the document keeps the button working even if the page content is replaced.
  document.addEventListener("click", (event) => {
    if (!event.target.closest("#theme")) return;
    root.dataset.mode = isDark() ? "light" : "dark";
    updateButton();
    try {
      localStorage.setItem("portfolio-mode", root.dataset.mode);
    } catch {
      // Storage can be blocked. The button still works for this visit.
    }
  });

  // Fills the bar at the top from 0 to 100% as the visitor scrolls down.
  function updateProgress() {
    const bar = document.getElementById("progress");
    const distance = root.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${distance > 0 ? Math.min(Math.max(scrollY / distance, 0), 1) : 0})`;
  }
  addEventListener("scroll", updateProgress, { passive: true });
  addEventListener("resize", updateProgress);
  updateProgress();

  // The headline letters hop when the page opens, and again when someone points at or taps the headline.
  const hello = document.getElementById("hello");
  if (hello) {
    const lastLetter = hello.querySelector(".word:last-child span:last-child");
    const hop = () => hello.classList.add("hop");
    lastLetter.addEventListener("animationend", () => hello.classList.remove("hop"));
    hello.addEventListener("pointerenter", hop);
    hop();
  }

  updateButton();
})();
