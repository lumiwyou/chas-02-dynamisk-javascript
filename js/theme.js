const themeToggleBtn = document.querySelector("#theme-toggle-btn");
const rootElement = document.documentElement;

themeToggleBtn.addEventListener("click", () => {
    const savedTheme = sessionStorage.getItem("preferred-theme");
    const isCurrentlyDark = savedTheme
        ? savedTheme === "theme-dark"
        : rootElement.classList.contains("theme-dark");

    const nextTheme = isCurrentlyDark ? "theme-light" : "theme-dark";

    rootElement.classList.remove("theme-dark", "theme-light");
    rootElement.classList.add(nextTheme);

    sessionStorage.setItem("preferred-theme", nextTheme);
    themeToggleBtn.textContent = nextTheme === "theme-dark" ? "Light mode" : "Dark mode";
});