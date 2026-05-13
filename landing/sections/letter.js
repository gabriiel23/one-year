// ============================================
// LETTER SECTION - Carta desplegable
// ============================================

export function initLetter() {
    const section = document.getElementById("letter");
    if (!section) return;

    section.innerHTML = `
    <div class="letter-wrapper section">

      <!-- Decoraciones flotantes de fondo -->
      <img src="../images/corazones.webp"       class="deco-float letter-bg-deco-1" alt="" aria-hidden="true" />
      <img src="../images/humo-fantasma.webp"   class="deco-float letter-bg-deco-2" alt="" aria-hidden="true" />
      <img src="../images/corazon.webp"         class="deco-float letter-bg-deco-3" alt="" aria-hidden="true" />
      <img src="../images/dino-naranja.png"     class="deco-float letter-bg-deco-4" alt="" aria-hidden="true" />
      <img src="../images/humo-fantasma-2.webp" class="deco-float letter-bg-deco-5" alt="" aria-hidden="true" />
      <img src="../images/huella-dino-2.webp"  class="deco-float letter-bg-deco-6" alt="" aria-hidden="true" />

      <div class="letter-header">
        <img src="../images/fantasma-amor-1.png" class="letter-deco letter-deco-left" alt="" aria-hidden="true" />
        <div class="letter-header-text">
          <span class="letter-tag">Para ti, con amor</span>
          <h2 class="letter-title">Una carta de mi corazón</h2>
          <div class="divider"></div>
        </div>
        <img src="../images/dino-amor-rojo.png" class="letter-deco letter-deco-right" alt="" aria-hidden="true" />
      </div>

      <!-- Sobre / envelope -->
      <div class="envelope-container" id="envelope-container">
        <div class="envelope" id="envelope">

          <!-- Tapa del sobre -->
          <div class="envelope-flap" id="envelope-flap">
            <div class="envelope-flap-inner"></div>
          </div>

          <!-- Cuerpo del sobre -->
          <div class="envelope-body">
            <div class="envelope-heart">❤️</div>
            <p class="envelope-hint">Toca para abrir</p>
          </div>

        </div>
      </div>

      <!-- Carta (oculta hasta abrir) -->
      <div class="letter-card" id="letter-card">
        <div class="letter-card-inner">

          <div class="letter-greeting">
            <img src="../images/fantasma-emoji.png" class="letter-emoji-deco" alt="" aria-hidden="true" />
            <p class="letter-date">13 de Mayo, 2026</p>
          </div>

          <div class="letter-body">
            <p class="letter-salutation">Mi amor,</p>

            <p>
              Hace un año, sin saberlo del todo, empezó algo que hoy es una de las
              cosas más bonitas que tengo en mi vida. Tú.
            </p>

            <p>
              Contigo aprendí que el amor también puede ser tranquilo, divertido
              y lleno de pequeños momentos que, sin darse cuenta, se vuelven los
              más importantes.
            </p>

            <p>
              Gracias por tu paciencia, por tus abrazos, por reírte de mis cosas
              raras y por dejarme ser parte de las tuyas.
            </p>

            <p>
              Este año fue solo el primero de muchos que quiero vivir contigo.
              No sé qué nos espera, pero sé que contigo, lo que sea, va a estar bien.
            </p>

            <p class="letter-closing">
              Con todo mi amor,<br/>
              <span class="letter-signature">Tu novio 👻</span>
            </p>
          </div>

        </div>
      </div>

    </div>
  `;

    _animateLetterEntrance();
    _setupEnvelope();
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
// Animación de entrada con Intersection Observer
// --------------------------------------------
function _animateLetterEntrance() {
    const header = document.querySelector(".letter-header");
    const envelope = document.getElementById("envelope-container");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                gsap.fromTo(
                    ".letter-header",
                    { opacity: 0, y: 40 },
                    { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
                );
                gsap.fromTo(
                    "#envelope-container",
                    { opacity: 0, scale: 0.85, y: 30 },
                    { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: "back.out(1.4)", delay: 0.3 }
                );
                gsap.fromTo(
                    ".letter-deco",
                    { opacity: 0, scale: 0.7 },
                    { opacity: 1, scale: 1, duration: 0.8, stagger: 0.2, ease: "back.out(1.4)", delay: 0.2 }
                );

                observer.disconnect();
            });
        },
        { threshold: 0.3 }
    );

    const section = document.getElementById("letter");
    if (section) observer.observe(section);
}

// --------------------------------------------
// Lógica de abrir el sobre
// --------------------------------------------
function _setupEnvelope() {
    const envelope = document.getElementById("envelope");
    const flap = document.getElementById("envelope-flap");
    const card = document.getElementById("letter-card");
    let opened = false;

    envelope.addEventListener("click", () => {
        if (opened) return;
        opened = true;

        // 1. Abre la tapa
        gsap.to(flap, {
            rotateX: -180,
            duration: 0.7,
            ease: "power2.inOut",
            transformOrigin: "top center",
        });

        // 2. Sale la carta del sobre
        gsap.fromTo(
            card,
            { opacity: 0, y: 40, scale: 0.95 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.9,
                ease: "back.out(1.2)",
                delay: 0.5,
                onStart: () => {
                    card.style.display = "block";
                },
            }
        );

        // 3. El sobre se achica y desvanece
        gsap.to(envelope, {
            opacity: 0,
            scale: 0.8,
            y: 20,
            duration: 0.6,
            delay: 0.8,
            ease: "power2.in",
            onComplete: () => {
                document.getElementById("envelope-container").style.display = "none";
            },
        });
    });
}
