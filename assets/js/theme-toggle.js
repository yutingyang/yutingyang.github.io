(function () {
  var STORAGE_KEY = "theme";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.textContent = theme === "dark" ? "☀️" : "🌙";
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "切換為淺色模式" : "切換為深色模式"
      );
    }
  }

  function getPreferredTheme() {
    var stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  var current = getPreferredTheme();
  applyTheme(current);

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(current);
    var btn = document.getElementById("theme-toggle-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      current = current === "dark" ? "light" : "dark";
      localStorage.setItem(STORAGE_KEY, current);
      applyTheme(current);
    });
  });
})();
