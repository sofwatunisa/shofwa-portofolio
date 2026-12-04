const themeKey = "shofwa-portfolio-theme";
const themeToggle = document.querySelector("#theme-toggle");
const selectedTheme = window.localStorage.getItem(themeKey) === "dark" ? "dark" : "light";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  if (!themeToggle) return;
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Aktifkan tema terang" : "Aktifkan tema gelap");
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
}

applyTheme(selectedTheme);
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    window.localStorage.setItem(themeKey, nextTheme);
    applyTheme(nextTheme);
  });
}
