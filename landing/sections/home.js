// ============================================
// HOME SECTION - Landing principal
// ============================================

export function initHome() {
    const section = document.getElementById("home");
    if (!section) return;

    section.innerHTML = `
    <div class="home-wrapper">

      <!-- Decoración fondo -->
      <div class="home-bg-decoration">
        <img src="images/dino-verde.png"    class="deco deco-dino-1"    alt="" aria-hidden="true" />
        <img src="images/fantasma.png"      class="deco deco-ghost-1"   alt="" aria-hidden="true" />
        <img src="images/dino-azul.png"     class="deco deco-dino-2"    alt="" aria-hidden="true" />
        <img src="images/fantasma-2.png"    class="deco deco-ghost-2"   alt="" aria-hidden="true" />
        
        <!-- Nuevas decoraciones flotantes -->
        <img src="images/humo-fantasma.webp"   class="deco-float home-bg-deco-1" alt="" aria-hidden="true" />
        <img src="images/huella-dino.png"      class="deco-float home-bg-deco-2" alt="" aria-hidden="true" />
        <img src="images/humo-fantasma-2.webp" class="deco-float home-bg-deco-3" alt="" aria-hidden="true" />
        <img src="images/huella-dino-2.webp"   class="deco-float home-bg-deco-4" alt="" aria-hidden="true" />
      </div>

      <!-- Contenido central -->
      <div class="home-content">

        <div class="home-badge">
          <span>13 Mayo 2025</span>
          <span class="badge-dot">·</span>
          <span>13 Mayo 2026</span>
        </div>

        <h1 class="home-title">Llego el año amorcitoo!</h1>
        <div class="divider"></div>

        <!-- FILA PRINCIPAL: TEXTO + COLLAGE -->
        <div class="home-main-row">
          <div class="home-text-column">
            <p class="home-description">
              Este año a sido bueno amorcito, hemos llorado, hemos reido, nos hemos enojado, nos hemos perdonado y lo mas importante seguimos juntos. Te amo con todo mi corazon y siempre seras lo mas importante para mi, porque contigo la vida es mas bonita mi amorcito. ❤️
            </p>
          </div>
          
          <div class="home-collage">
            <div class="collage-item item-1"><img src="images/nosotros-1.jpeg" alt="Nosotros 1" /></div>
            <div class="collage-item item-2"><img src="images/nosotros-2.jpeg" alt="Nosotros 2" /></div>
            <div class="collage-item item-3"><img src="images/nosotros-3.jpeg" alt="Nosotros 3" /></div>
            <div class="collage-item item-4"><img src="images/nosotros-4.jpeg" alt="Nosotros 4" /></div>
          </div>
        </div>

        <p class="home-subtitle">
          Hace un año no sabiamos que nos esperaba, pero miranos amorcito, seguimos aqui.
        </p>

        <!-- CONTADOR DETALLADO (Compacto) --> 
        <div class="detailed-counter" id="detailed-counter">
            <div class="counter-box"><span id="count-months">-</span><label>Meses</label></div>
            <div class="counter-box"><span id="count-weeks">-</span><label>Sem.</label></div>
            <div class="counter-box"><span id="count-days">-</span><label>Días</label></div>
            <div class="counter-box"><span id="count-hours">-</span><label>Hrs</label></div>
            <div class="counter-box"><span id="count-mins">-</span><label>Min</label></div>
            <div class="counter-box"><span id="count-secs">-</span><label>Seg</label></div>
        </div>

        <div class="home-hint" id="scroll-to-gallery" style="cursor: pointer;">
          <span class="hint-arrow">↓</span>
        </div>

      </div>

    </div>
  `;

    _initDetailedCounter();
    _setupScrollHint();
}

// --------------------------------------------
// Scroll suave a la galería
// --------------------------------------------
function _setupScrollHint() {
    const hint = document.getElementById("scroll-to-gallery");
    if (!hint) return;
    hint.addEventListener("click", () => {
        const gallery = document.getElementById("gallery");
        if (gallery) {
            gallery.scrollIntoView({ behavior: "smooth" });
        }
    });
}

// --------------------------------------------
// Contador detallado en tiempo real
// --------------------------------------------
function _initDetailedCounter() {
    const startDate = new Date("2025-05-13T00:00:00");

    const update = () => {
        const now = new Date();
        const diffMs = now - startDate;

        // Cálculos
        const totalSecs = Math.floor(diffMs / 1000);
        const totalMins = Math.floor(totalSecs / 60);
        const totalHours = Math.floor(totalMins / 60);
        const totalDays = Math.floor(totalHours / 24);

        // Meses aproximados (30.44 días por mes)
        const months = Math.floor(totalDays / 30.436875);
        const weeks = Math.floor(totalDays / 7);

        // Valores para el display
        const displayHours = totalHours % 24;
        const displayMins = totalMins % 60;
        const displaySecs = totalSecs % 60;

        // Inyectar en el DOM
        const ids = {
            "count-months": months,
            "count-weeks": weeks,
            "count-days": totalDays,
            "count-hours": displayHours,
            "count-mins": displayMins,
            "count-secs": displaySecs
        };

        for (const [id, val] of Object.entries(ids)) {
            const el = document.getElementById(id);
            if (el) el.textContent = val;
        }
    };

    update();
    setInterval(update, 1000);
}

// --------------------------------------------
// Animaciones de entrada con GSAP
// --------------------------------------------
export function animateHome() {
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    tl
        .fromTo(".home-badge",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6 }
        )
        .fromTo(".home-title",
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8 },
            "-=0.2"
        )
        .fromTo(".divider",
            { opacity: 0, scaleX: 0 },
            { opacity: 1, scaleX: 1, duration: 0.6, transformOrigin: "center" },
            "-=0.3"
        )
        .fromTo(".home-main-row",
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
            "-=0.4"
        )
        .fromTo(".home-subtitle",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.7 },
            "-=0.6"
        )
        .fromTo(".counter-box",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
            "-=0.4"
        )
        .fromTo(".home-hint",
            { opacity: 0 },
            { opacity: 1, duration: 0.6 },
            "-=0.1"
        )
        // Dinos y fantasmas flotan
        .fromTo(".deco",
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 1, stagger: 0.2, ease: "back.out(1.4)" },
            "-=0.8"
        );

    // Flotado continuo de decoraciones
    gsap.to(".deco-dino-1", { y: -12, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to(".deco-ghost-1", { y: -15, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.5 });
    gsap.to(".deco-dino-2", { y: -10, duration: 3.6, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.0 });
    gsap.to(".deco-ghost-2", { y: -13, duration: 3.0, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.5 });
}
