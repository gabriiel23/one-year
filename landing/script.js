import { initHome, animateHome } from "./sections/home.js";
import { initGallery } from "./sections/gallery.js";
import { initCustomCursor } from "./cursor.js";

document.addEventListener("DOMContentLoaded", () => {
    initHome();
    initGallery();
    initCustomCursor();
});

// Escuchar cuando el splash termina para arrancar las animaciones de la landing
window.addEventListener("splashFinished", () => {
    animateHome();
});