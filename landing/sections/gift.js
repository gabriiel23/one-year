// ============================================
// GIFT SECTION - La sorpresa
// ============================================

export function initGift() {
    const section = document.getElementById("gift");
    if (!section) return;

    section.innerHTML = `
    <div class="gift-wrapper section">

      <!-- Decoraciones flotantes de fondo -->
      <img src="../images/huella-dino-2.webp"  class="deco-float gift-bg-deco-1" alt="" aria-hidden="true" />
      <img src="../images/dino-azul.png"       class="deco-float gift-bg-deco-2" alt="" aria-hidden="true" />
      <img src="../images/fantasma-2.png"      class="deco-float gift-bg-deco-3" alt="" aria-hidden="true" />
      <img src="../images/corazon.webp"        class="deco-float gift-bg-deco-4" alt="" aria-hidden="true" />
      <img src="../images/humo-fantasma.webp"  class="deco-float gift-bg-deco-5" alt="" aria-hidden="true" />
      <img src="../images/dino-verde.png"      class="deco-float gift-bg-deco-6" alt="" aria-hidden="true" />

      <!-- Header -->
      <div class="gift-header">
        <img src="../images/dino-naranja.png" class="gift-deco-left"  alt="" aria-hidden="true" />
        <div class="gift-header-text">
          <span class="gift-tag">Algo especial para ti</span>
          <h2 class="gift-title">Tu regalo 🎁</h2>
          <div class="divider"></div>
          <p class="gift-subtitle">
            Hay algo esperándote...<br/>sigue las instrucciones para encontrarlo.
          </p>
        </div>
        <img src="../images/fantasma-amor-3.webp" class="gift-deco-right" alt="" aria-hidden="true" />
      </div>

      <!-- Caja de regalo animada -->
      <div class="gift-box-container" id="gift-box-container">
        <div class="gift-box" id="gift-box">
          <div class="gift-box-lid">
            <div class="gift-ribbon-h"></div>
            <div class="gift-bow">
              <div class="gift-bow-left"></div>
              <div class="gift-bow-right"></div>
            </div>
          </div>
          <div class="gift-box-body">
            <div class="gift-ribbon-v"></div>
          </div>
        </div>
        <p class="gift-box-hint">Toca la caja para abrir tu regalo</p>
      </div>

      <!-- Instrucciones (ocultas hasta abrir) -->
      <div class="gift-instructions" id="gift-instructions">

        <div class="gift-intro-card">
          <span class="gift-intro-icon">🎮</span>
          <p class="gift-intro-text">
            Te conseguí algo que sé que vas a amar.<br/>
            Sigue estos pasos para encontrarlo:
          </p>
        </div>

        <div class="gift-steps" id="gift-steps">

          <div class="gift-step" data-step="1">
            <div class="step-number">1</div>
            <div class="step-content">
              <h4 class="step-title">Abre el explorador de archivos</h4>
              <p class="step-desc">
                En tu computadora, abre el explorador de archivos
                (puedes presionar <kbd>Win + E</kbd> en Windows).
              </p>
            </div>
            <div class="step-icon">📁</div>
          </div>

          <div class="gift-step" data-step="2">
            <div class="step-number">2</div>
            <div class="step-content">
              <h4 class="step-title">Ve al disco o carpeta compartida</h4>
              <p class="step-desc">
                Busca la unidad o carpeta donde te compartí el archivo.
                Puede ser un disco externo, una carpeta en red, o donde acordamos.
              </p>
            </div>
            <div class="step-icon">💾</div>
          </div>

          <div class="gift-step" data-step="3">
            <div class="step-number">3</div>
            <div class="step-content">
              <h4 class="step-title">Busca la carpeta <span class="step-highlight">"Para ti ❤️"</span></h4>
              <p class="step-desc">
                Dentro encontrarás una carpeta con ese nombre.
                Ábrela — ahí está todo lo que necesitas.
              </p>
            </div>
            <div class="step-icon">❤️</div>
          </div>

          <div class="gift-step" data-step="4">
            <div class="step-number">4</div>
            <div class="step-content">
              <h4 class="step-title">Encuentra <span class="step-highlight">Resident Evil</span></h4>
              <p class="step-desc">
                Dentro de la carpeta verás el juego. Instálalo, ábrelo,
                y disfrútalo mucho — lo mereces. 🎮
              </p>
            </div>
            <div class="step-icon">🧟</div>
          </div>

        </div>

        <!-- Mensaje final -->
        <div class="gift-final" id="gift-final">
          <div class="gift-final-inner">
            <img src="../images/dino-amor-rojo.png" class="gift-final-dino" alt="" aria-hidden="true" />
            <p class="gift-final-text">
              Ojalá te guste mucho, amor. Cada vez que juegues,
              recuerda que lo elegí pensando en ti. ❤️
            </p>
            <img src="../images/fantasma-amor-1.png" class="gift-final-ghost" alt="" aria-hidden="true" />
          </div>
        </div>

      </div>

    </div>
  `;

    _animateGiftEntrance();
    _setupGiftBox();
    _setupBackTransition();
}

// --------------------------------------------
// Transición de salida para el botón volver
// --------------------------------------------
function _setupBackTransition() {
    const btn = document.querySelector(".back-btn");
    const main = document.getElementById("main-content");
    if (!btn || !main) return;

    btn.addEventListener("click", (e) => {
        e.preventDefault();
        const url = btn.getAttribute("href") || "index.html";
        
        gsap.to(main, {
            opacity: 0,
            duration: 0.5,
            ease: "power2.in",
            onComplete: () => {
                window.location.href = url + "?fromSubpage=true";
            }
        });
    });
}

// --------------------------------------------
// Animación de entrada
// --------------------------------------------
function _animateGiftEntrance() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                gsap.fromTo(".gift-header",
                    { opacity: 0, y: 40 },
                    { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
                );
                gsap.fromTo("#gift-box-container",
                    { opacity: 0, scale: 0.8, y: 30 },
                    { opacity: 1, scale: 1, y: 0, duration: 1, ease: "back.out(1.6)", delay: 0.4 }
                );
                gsap.fromTo(".gift-deco-left, .gift-deco-right",
                    { opacity: 0, scale: 0.7 },
                    { opacity: 1, scale: 1, duration: 0.8, stagger: 0.2, ease: "back.out(1.4)", delay: 0.3 }
                );

                // Caja flota suavemente
                gsap.to("#gift-box", {
                    y: -10,
                    duration: 2.5,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                    delay: 1.2,
                });

                observer.disconnect();
            });
        },
        { threshold: 0.3 }
    );

    const section = document.getElementById("gift");
    if (section) observer.observe(section);
}

// --------------------------------------------
// Interacción con la caja de regalo
// --------------------------------------------
function _setupGiftBox() {
    const box = document.getElementById("gift-box");
    const boxContainer = document.getElementById("gift-box-container");
    const instructions = document.getElementById("gift-instructions");
    const steps = document.querySelectorAll(".gift-step");
    let opened = false;

    box.addEventListener("click", () => {
        if (opened) return;
        opened = true;

        // 1. Tapa salta
        gsap.to(".gift-box-lid", {
            y: -60,
            rotation: -15,
            opacity: 0,
            duration: 0.6,
            ease: "back.out(2)",
        });

        // 2. Caja tiembla de emoción
        gsap.to("#gift-box", {
            x: 6,
            duration: 0.08,
            repeat: 5,
            yoyo: true,
            ease: "none",
            delay: 0.1,
        });

        // 3. Partículas de confeti (emojis)
        _spawnConfetti(boxContainer);

        // 4. Caja desaparece
        gsap.to(boxContainer, {
            opacity: 0,
            scale: 0.85,
            y: 20,
            duration: 0.5,
            delay: 0.7,
            ease: "power2.in",
            onComplete: () => {
                boxContainer.style.display = "none";

                // 5. Aparecen las instrucciones
                instructions.style.display = "block";
                gsap.fromTo(instructions,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }
                );

                // 6. Pasos aparecen uno a uno
                gsap.fromTo(steps,
                    { opacity: 0, x: -30 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.6,
                        stagger: 0.25,
                        ease: "power2.out",
                        delay: 0.3,
                    }
                );

                // 7. Mensaje final aparece al último
                gsap.fromTo("#gift-final",
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: "power2.out",
                        delay: 0.3 + steps.length * 0.25 + 0.4,
                    }
                );
            },
        });
    });
}

// --------------------------------------------
// Confeti de emojis
// --------------------------------------------
function _spawnConfetti(container) {
    const emojis = ["❤️", "🎮", "🎁", "✨", "🧟", "💝", "🎉", "⭐"];
    const count = 18;

    for (let i = 0; i < count; i++) {
        const el = document.createElement("span");
        el.className = "confetti-emoji";
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.cssText = `
      position: absolute;
      font-size: ${Math.random() * 16 + 14}px;
      left: 50%;
      top: 50%;
      pointer-events: none;
      z-index: 10;
      user-select: none;
    `;
        container.style.position = "relative";
        container.appendChild(el);

        gsap.to(el, {
            x: (Math.random() - 0.5) * 300,
            y: (Math.random() - 0.5) * 300,
            opacity: 0,
            rotation: Math.random() * 360,
            duration: Math.random() * 0.8 + 0.8,
            ease: "power2.out",
            delay: Math.random() * 0.3,
            onComplete: () => el.remove(),
        });
    }
}
