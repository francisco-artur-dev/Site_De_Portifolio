const menu = document.getElementById("main-menu");
const button = document.getElementById("hamburguer");

if (menu && button) {
    const closeMenu = () => {
        menu.classList.remove("active");
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Abrir menu");
    };

    button.addEventListener("click", () => {
        const isExpanded = button.getAttribute("aria-expanded") === "true";

        menu.classList.toggle("active", !isExpanded);
        button.setAttribute("aria-expanded", String(!isExpanded));
        button.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
    });

    menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
            button.focus();
        }
    });
}
