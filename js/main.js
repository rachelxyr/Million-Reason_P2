const themeBtn = document.querySelector("#themeBtn");
//switches from light and dark mode
themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme",goDark ? "dark" : "light");
    themeBtn.textContent = goDark? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});