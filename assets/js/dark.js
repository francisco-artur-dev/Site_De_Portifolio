(() => {
    const button = document.getElementById("dark-mode");
    const image = document.querySelector(".imag");

    if (!button) return;

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");
    let savedMode = null;

    try {
        savedMode = localStorage.getItem("modo");
    } catch (error) {
        // A preferência continua funcional mesmo quando o armazenamento está bloqueado.
    }

    const initialDark = savedMode === "escuro" || (savedMode !== "claro" && systemPreference.matches);

    const applyTheme = (dark, persist = true) => {
        document.body.classList.toggle("dark", dark);
        button.setAttribute("aria-pressed", String(dark));
        button.setAttribute("aria-label", dark ? "Activar modo claro" : "Activar modo escuro");

        const icon = button.querySelector(".theme-icon");
        const label = button.querySelector(".theme-label");
        if (icon) icon.textContent = dark ? "☀" : "☾";
        if (label) label.textContent = dark ? "Modo claro" : "Modo escuro";

        if (image) {
            image.src = dark ? "assets/img/escuro.jpg" : "assets/img/devs.jpg";
        }

        if (themeMeta) {
            themeMeta.setAttribute("content", dark ? "#151b24" : "#f2f4f7");
        }

        if (persist) {
            savedMode = dark ? "escuro" : "claro";
            try {
                localStorage.setItem("modo", dark ? "escuro" : "claro");
            } catch (error) {
                // A alternância permanece disponível durante a sessão.
            }
        }
    };

    applyTheme(initialDark, false);

    button.addEventListener("click", () => {
        applyTheme(!document.body.classList.contains("dark"));
    });

    systemPreference.addEventListener?.("change", (event) => {
        if (savedMode === null) applyTheme(event.matches, false);
    });
})();
