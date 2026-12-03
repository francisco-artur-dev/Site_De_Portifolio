const button = document.getElementById("dark-mode");
const image = document.querySelector(".imag");

if (button) {
    const savedMode = localStorage.getItem("modo");
    const darkModeEnabled = savedMode === "escuro";

    document.body.classList.toggle("dark", darkModeEnabled);
    button.textContent = darkModeEnabled ? "Modo Claro" : "Modo Noturno";
    button.setAttribute("aria-pressed", String(darkModeEnabled));

    if (image && darkModeEnabled) {
        image.src = "assets/img/escuro.jpg";
    }

    button.addEventListener("click", () => {
        const enabled = document.body.classList.toggle("dark");

        localStorage.setItem("modo", enabled ? "escuro" : "claro");
        button.textContent = enabled ? "Modo Claro" : "Modo Noturno";
        button.setAttribute("aria-pressed", String(enabled));

        if (image) {
            image.src = enabled ? "assets/img/escuro.jpg" : "assets/img/devs.jpg";
        }
    });
}
