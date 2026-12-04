(() => {
    const menu = document.getElementById("main-menu");
    const button = document.getElementById("hamburguer");

    if (!menu || !button) return;

    const closeMenu = ({ restoreFocus = false } = {}) => {
        menu.classList.remove("active");
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Abrir menu");
        button.querySelector("span").textContent = "☰";
        if (restoreFocus) button.focus();
    };

    button.addEventListener("click", () => {
        const isExpanded = button.getAttribute("aria-expanded") === "true";

        menu.classList.toggle("active", !isExpanded);
        button.setAttribute("aria-expanded", String(!isExpanded));
        button.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
        button.querySelector("span").textContent = isExpanded ? "☰" : "×";
    });

    menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("click", (event) => {
        if (!menu.contains(event.target) && !button.contains(event.target)) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu({ restoreFocus: true });
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) closeMenu();
    });
})();
