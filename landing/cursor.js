// --------------------------------------------
// Lógica del Cursor Personalizado Global
// --------------------------------------------
export function initCustomCursor() {
    const cursor = document.getElementById("custom-cursor");
    if (!cursor) return;

    // Movimiento
    window.addEventListener("mousemove", (e) => {
        requestAnimationFrame(() => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
        });
    });

    // Detectar hovers en elementos interactivos
    const interactiveSelectors = "a, button, .month-tab, .gallery-item, .envelope-container, .back-btn, [role='button']";
    
    document.addEventListener("mouseover", (e) => {
        if (e.target.closest(interactiveSelectors)) {
            cursor.classList.add("hover");
        }
    });

    document.addEventListener("mouseout", (e) => {
        if (e.target.closest(interactiveSelectors)) {
            cursor.classList.remove("hover");
        }
    });

    // Forzar cursor-hover al hacer clic (mousedown)
    document.addEventListener("mousedown", () => {
        cursor.classList.add("hover");
    });

    document.addEventListener("mouseup", (e) => {
        // Al soltar, solo quitamos el hover si NO estamos sobre un elemento interactivo
        if (!e.target.closest(interactiveSelectors)) {
            cursor.classList.remove("hover");
        }
    });
}
