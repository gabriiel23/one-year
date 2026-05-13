// ============================================
// SPLASH SCREEN - Secuencia de textos animada
// ============================================

const SPLASH_TEXTS = [
    { id: "splash-1", hold: 2.5 },
    { id: "splash-2", hold: 3.2 },
    { id: "splash-3", hold: 3.0 },
    { id: "splash-4", hold: 3.5 },
];

const FADE_DURATION = 2.0;  // segundos en aparecer
const FADE_OUT = 0.8;  // segundos en desaparecer
const INITIAL_DELAY = 0.5;  // pausa antes de arrancar

function initSplash() {
    const splash = document.getElementById("splash-screen");
    const main = document.getElementById("main-content");

    if (!splash || !main) return;

    // --- LÓGICA DE SALTO INTELIGENTE ---
    const referrer = document.referrer;
    const navType = performance.getEntriesByType("navigation")[0]?.type;

    // Saltamos el splash SOLO si:
    // 1. Viene de una de las subpáginas
    // 2. Y NO es una recarga (F5)
    const isComingFromSubpage = referrer.includes("letter.html") || referrer.includes("gift.html");
    const isReload = navType === "reload";

    if (isComingFromSubpage && !isReload) {
        splash.style.display = "none";
        main.style.visibility = "visible";
        main.style.opacity = "1";

        // Avisamos que la landing está lista de inmediato
        setTimeout(() => {
            window.dispatchEvent(new CustomEvent("splashFinished"));
        }, 0);
        return;
    }

    const tl = gsap.timeline();

    // --- Secuencia de cada texto ---
    SPLASH_TEXTS.forEach(({ id, hold }) => {
        const el = document.getElementById(id);
        if (!el) return;

        tl
            // Aparece desde abajo suavemente
            .fromTo(
                el,
                { opacity: 0, y: 24 },
                { opacity: 1, y: 0, duration: FADE_DURATION, ease: "power2.out" }
            )
            // Espera mientras se lee
            .to(el, { duration: hold })
            // Desaparece suavemente hacia arriba
            .to(el, {
                opacity: 0,
                y: -16,
                duration: FADE_OUT,
                ease: "power2.in",
            });
    });

    // --- Transición final: splash sale, main entra ---
    tl
        .to(splash, {
            opacity: 0,
            duration: 1.0,
            ease: "power2.inOut",
            onComplete: () => {
                splash.style.display = "none";
            },
        })
        .set(main, { visibility: "visible" })
        .to(main, {
            opacity: 1,
            duration: 1.2,
            ease: "power2.out",
            onStart: () => {
                // Disparar evento justo cuando la landing empieza a aparecer
                window.dispatchEvent(new CustomEvent("splashFinished"));
            }
        });
}

// Arrancar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
    const referrer = document.referrer;
    const navType = performance.getEntriesByType("navigation")[0]?.type;
    const isComingFromSubpage = referrer.includes("letter.html") || referrer.includes("gift.html");
    const isReload = navType === "reload";

    if (isComingFromSubpage && !isReload) {
        // Si viene de subpágina y NO es recarga, saltar de inmediato
        initSplash();
    } else {
        // Si es recarga o entrada directa, mostrar splash con su pausa inicial
        gsap.delayedCall(INITIAL_DELAY, initSplash);
    }
});
