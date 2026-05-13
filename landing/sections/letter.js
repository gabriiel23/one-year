// ============================================
// LETTER SECTION - Carta desplegable
// ============================================

export function initLetter() {
    const section = document.getElementById("letter");
    if (!section) return;

    section.innerHTML = `
    <div class="letter-wrapper section">

      <!-- Decoraciones flotantes de fondo -->
      <img src="images/corazones.webp"       class="deco-float letter-bg-deco-1" alt="" aria-hidden="true" />
      <img src="images/humo-fantasma.webp"   class="deco-float letter-bg-deco-2" alt="" aria-hidden="true" />
      <img src="images/corazon.webp"         class="deco-float letter-bg-deco-3" alt="" aria-hidden="true" />
      <img src="images/dino-naranja.png"     class="deco-float letter-bg-deco-4" alt="" aria-hidden="true" />
      <img src="images/humo-fantasma-2.webp" class="deco-float letter-bg-deco-5" alt="" aria-hidden="true" />
      <img src="images/huella-dino-2.webp"  class="deco-float letter-bg-deco-6" alt="" aria-hidden="true" />

      <div class="letter-header">
        <img src="images/fantasma-amor-1.png" class="letter-deco letter-deco-left" alt="" aria-hidden="true" />
        <div class="letter-header-text">
          <span class="letter-tag">Para ti amorcito</span>
          <h2 class="letter-title">Una carta de mi corazón</h2>
          <div class="divider"></div>
        </div>
        <img src="images/dino-amor-rojo.png" class="letter-deco letter-deco-right" alt="" aria-hidden="true" />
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
            <img src="images/fantasma-emoji.png" class="letter-emoji-deco" alt="" aria-hidden="true" />
            <p class="letter-date">13 de Mayo, 2026</p>
          </div>

          <div class="letter-body">
            <p class="letter-salutation">Mi amorcito,</p>

            <p>
              Desde el mes pasado estaba pensando en que podia hacer, y es raro porque estabamos teniendo muchos conflictos y no sabia con certeza si este dia llegaria, pero aun asi no me importo y decidi ir haciendo todo esto, porque creo que inconsientemete siempre tengo fe en que lo nuestro va a estar bien amorcito. 
            </p>

            <p>
              Y asi, llego el diaa mi vida, no se que decirte amorcito que no te haya dicho, la verdad es que me siento muy feliz de estar contigo y de poder celebrar este dia tan especial, eres la mejor persona que he conocido y te amo mas de lo que te imaginas.
            </p>

            <p>
              Se que a veces soy complicado amorcito, lo se, pero creeme que detras de todo el "berrinche" que pueda hacer, hay un hombrecito que te ama muchisimo y que con un poco de tiempo, se le pasa lo bravo jaja. 
            </p>
            
            <p>
              Estoy seguro amorcito de que vamos a tener dias dificiles, pero estoy mas seguro de que vamos a tener muchos dias hermosos, y por esos dias creo que vale la pena todo esto amorcito, creo que las cosas complicadas que nos han pasado, han servido para hacer mas fuerte nuestra relacion. 
            </p>

            <p>
              Esto que hago es poco comparado con todo lo que significas para mi, espero un dia poderte dar el mundo entero, porque tu amorcito, tu lo mereces todo. 
            </p>

            <p>
              Quiero que sepas amorcito que no me arrepiento de nada, de cada risa, de cada llanto, de cada momento que he pasado contigo, todo ha valido la pena, y espero que podamos tener muchos momentos mas juntos, que nuestro amor sea mas fuerte que cualquier cosa. 
            </p>

            <p>
              Espero que te guste este regalito amorcito, lo hice con todo mi amor, espero que cada detalle te haga sonreir como tu me haces sonreir a mi todos los dias. TE AMO MUCHISIMO MI AMOORCITOOO ❤️ 
            </p>

            <p class="letter-closing">
              Con muchisimo amor,<br/>
              <span class="letter-signature">Tu noviecito 👻</span>
            </p>

            <div class="letter-greeting">
              <p class="letter-date">Ahora si, anda a abrir la cajita 🎁</p>
            </div>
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
