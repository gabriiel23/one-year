// ============================================
// GALLERY SECTION
// ============================================
import { MONTHS, CLOUDINARY } from "../config.js";

export function initGallery() {
    const section = document.getElementById("gallery");
    if (!section) return;

    section.innerHTML = `
    <div class="gallery-wrapper section">
    
      <!-- Decoraciones flotantes de fondo -->
      <img src="images/humo-fantasma.webp"   class="deco-float gallery-bg-deco-1" alt="" aria-hidden="true" />
      <img src="images/huella-dino.png"      class="deco-float gallery-bg-deco-2" alt="" aria-hidden="true" />
      <img src="images/humo-fantasma-2.webp" class="deco-float gallery-bg-deco-3" alt="" aria-hidden="true" />
      <img src="images/huella-dino-2.webp"   class="deco-float gallery-bg-deco-4" alt="" aria-hidden="true" />

      <!-- Header -->
      <div class="gallery-header">
        <img src="images/dino-amor-verde.png" class="gallery-deco-left"  alt="" aria-hidden="true" />
        <div class="gallery-header-text">
          <span class="gallery-tag">Algunos momentos</span>
          <h2 class="gallery-title">Y muchos mas en nuestros corazones</h2>
          <div class="divider"></div>
        </div>
        <img src="images/fantasma-amor-2.webp" class="gallery-deco-right" alt="" aria-hidden="true" />
      </div>

      <!-- Navegación de meses con flechas -->
      <div class="months-nav-wrapper">
        <button class="months-arrow months-arrow-prev" id="months-arrow-prev" aria-label="Mes anterior">‹</button>
        <div class="months-nav" id="months-nav">
          ${MONTHS.map((m, i) => `
            <button class="month-tab ${i === 0 ? "active" : ""}" data-index="${i}">
              <span>${m.emoji}</span>
              <span>${m.label}</span>
            </button>
          `).join("")}
        </div>
        <button class="months-arrow months-arrow-next" id="months-arrow-next" aria-label="Mes siguiente">›</button>
      </div>

      <!-- Contenido del mes -->
      <div class="month-content" id="month-content">

        <!-- Loading (primer acceso) -->
        <div class="month-loading" id="month-loading">
          <div class="loading-spinner"></div>
          <p>Cargando recuerdos...</p>
        </div>

        <!-- Skeleton screen (cambio de mes) -->
        <div class="month-skeleton" id="month-skeleton" style="display:none">
          <div class="skeleton-hero">
            <div class="skeleton-block skeleton-photo"></div>
            <div class="skeleton-info">
              <div class="skeleton-block skeleton-title"></div>
              <div class="skeleton-block skeleton-divider"></div>
              <div class="skeleton-block skeleton-line"></div>
              <div class="skeleton-block skeleton-line skeleton-line--short"></div>
              <div class="skeleton-block skeleton-line"></div>
            </div>
          </div>
          <div class="skeleton-carousel">
            <div class="skeleton-block skeleton-thumb"></div>
            <div class="skeleton-block skeleton-thumb"></div>
            <div class="skeleton-block skeleton-thumb"></div>
            <div class="skeleton-block skeleton-thumb"></div>
          </div>
        </div>

        <!-- Layout principal: foto destacada + info -->
        <div class="month-hero" id="month-hero" style="display:none">
          <div class="month-hero-photo" id="month-hero-photo">
            <img id="month-hero-img" src="" alt="Foto destacada" />
            <button class="hero-expand-btn" id="hero-expand-btn" title="Ver completa">⛶</button>
          </div>
          <div class="month-hero-info">
            <h3 class="month-hero-title" id="month-hero-title"></h3>
            <div class="month-hero-divider"></div>
            <p class="month-hero-text" id="month-hero-text"></p>
          </div>
        </div>

        <!-- Carrusel de fotos restantes -->
        <div class="month-carousel-wrapper" id="month-carousel-wrapper" style="display:none">
          <button class="carousel-arrow carousel-prev" id="carousel-prev" aria-label="Foto anterior">‹</button>
          <div class="month-carousel-clip">
            <div class="month-carousel" id="month-carousel"></div>
          </div>
          <button class="carousel-arrow carousel-next" id="carousel-next" aria-label="Foto siguiente">›</button>
        </div>

        <!-- Sin fotos -->
        <div class="month-empty" id="month-empty" style="display:none">
          <span>📷</span>
          <p>Aún no hay fotos en este mes</p>
        </div>

      </div>

      <!-- Navegación final: Destinos Especiales -->
      <div class="gallery-final-nav">
        <div class="final-nav-header">
          <span class="final-tag">Esto no acaba aun amorcitooo</span>
          <h2 class="final-title">Todavia hay algo mas que mostrarte</h2>
          <h2 class="letter-title">Primero abre la cartita, luego el regalito</h2>
          <div class="divider"></div>
        </div>

        <div class="final-cards-container">
          <!-- Tarjeta Carta -->
          <div class="final-card card-letter" id="nav-to-letter">
            <div class="card-glow"></div>
            <div class="card-icon">💌</div>
            <div class="card-content">
              <h3>Una cartita...</h3>
              <p>Con todo el corazon mi niña hermosa 🩷</p>
            </div>
          </div>

          <!-- Tarjeta Regalo -->
          <div class="final-card card-gift" id="nav-to-gift">
            <div class="card-glow"></div>
            <div class="card-icon">🎁</div>
            <div class="card-content">
              <h3>Un regalito...</h3>
              <p>Espero te guste mucho amorcitooo ❤️‍🩹</p>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- LIGHTBOX -->
    <div class="lightbox" id="lightbox">
      <button class="lightbox-close" id="lightbox-close">✕</button>
      <button class="lightbox-prev"  id="lightbox-prev">‹</button>
      <button class="lightbox-next"  id="lightbox-next">›</button>
            
      <!-- Skeleton para el lightbox -->
      <div class="lightbox-skeleton" id="lightbox-skeleton">
        <div class="skeleton-shimmer"></div>
      </div>

      <div class="lightbox-img-wrap" id="lightbox-img-wrap">
        <img class="lightbox-img" id="lightbox-img" src="" alt="" style="opacity: 0;" />
      </div>
      <div class="lightbox-counter" id="lightbox-counter"></div>
    </div>
  `;

    _initGallery();
    _setupFooterNav();
}

// --------------------------------------------
// Estado global
// --------------------------------------------
let currentMonth = 0;
let currentPhotos = [];
let carouselOffset = 0;
let lightboxIndex = 0;
let zoomLevel = 1;
let cache = {};

const CAROUSEL_VISIBLE = 4; // Fotos visibles a la vez en el carrusel

// --------------------------------------------
// Inicializar
// --------------------------------------------
function _initGallery() {
    _setupMonthsNav();
    _setupCarouselArrows();
    _setupLightbox();
    _animateGalleryEntrance();
}

// --------------------------------------------
// Construir URL de Cloudinary
// --------------------------------------------
function _buildUrl(publicId, width) {
    const ext = publicId.includes("webp") ? ".webp" : ".jpg";
    return `${CLOUDINARY.baseUrl}/q_auto,f_auto,w_${width}/${publicId}${ext}`;
}

// --------------------------------------------
// Cargar fotos de un mes
// --------------------------------------------
async function _loadMonth(index) {
    currentMonth = index;
    const month = MONTHS[index];

    // Mostrar skeleton INMEDIATAMENTE (oculta el contenido anterior sin delay)
    _showSkeleton();

    if (cache[index]) {
        // Pequeño delay para que el skeleton sea visible (evita flash)
        await new Promise(r => setTimeout(r, 120));
        currentPhotos = cache[index];
        _renderMonth(cache[index], index);
        return;
    }

    // Sin cache: pequeño delay antes de procesar
    await new Promise(r => setTimeout(r, 200));

    const photos = month.photos.map(id => ({ public_id: id }));
    cache[index] = photos;
    currentPhotos = photos;
    _renderMonth(photos, index);
}

// --------------------------------------------
// Renderizar contenido del mes
// --------------------------------------------
function _renderMonth(photos, index) {
    const month = MONTHS[index];
    currentPhotos = photos;
    carouselOffset = 0;

    // Ocultar skeleton y todos los estados
    _hideSkeleton();

    const hero    = document.getElementById("month-hero");
    const carousel = document.getElementById("month-carousel-wrapper");
    const empty   = document.getElementById("month-empty");

    if (photos.length === 0) {
        hero.style.display     = "none";
        carousel.style.display = "none";
        empty.style.display    = "flex";
        gsap.fromTo(empty, { opacity: 0 }, { opacity: 1, duration: 0.4 });
        return;
    }

    empty.style.display = "none";

    // — Foto destacada —
    const heroImg = document.getElementById("month-hero-img");
    heroImg.src = _buildUrl(photos[0].public_id, 900);
    heroImg.alt = `${month.label} - foto principal`;

    document.getElementById("month-hero-title").textContent = `${month.emoji} ${month.label}`;
    document.getElementById("month-hero-text").textContent  = month.caption;

    // expand hero → lightbox
    document.getElementById("hero-expand-btn").onclick  = () => _openLightbox(0);
    document.getElementById("month-hero-img").onclick   = () => _openLightbox(0);

    hero.style.display = "flex";
    gsap.fromTo(hero,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
    );

    // — Carrusel del resto —
    if (photos.length > 1) {
        _renderCarousel(photos);
        carousel.style.display = "flex";
    } else {
        carousel.style.display = "none";
    }
}

// --------------------------------------------
// Carrusel de fotos adicionales
// --------------------------------------------
function _renderCarousel(photos) {
    const track = document.getElementById("month-carousel");
    // Saltamos la foto 0 (es la destacada)
    const rest = photos.slice(1);

    // Resetear posición al cambiar de mes
    carouselOffset = 0;
    track.style.transform = "translateX(0)";

    track.innerHTML = rest.map((photo, i) => `
        <div class="carousel-item" data-index="${i + 1}">
          <img src="${_buildUrl(photo.public_id, 500)}" alt="Foto ${i + 2}" loading="lazy" />
          <div class="carousel-item-overlay"><span>🔍</span></div>
        </div>
    `).join("");

    gsap.fromTo(".carousel-item",
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.4, stagger: 0.07, ease: "power2.out" }
    );

    track.querySelectorAll(".carousel-item").forEach(item => {
        item.addEventListener("click", () => {
            _openLightbox(parseInt(item.dataset.index));
        });
    });

    // Delay para que el DOM esté pintado y offsetWidth tenga valor real
    setTimeout(_updateCarouselPosition, 150);
}

function _getItemStep() {
    const track = document.getElementById("month-carousel");
    const items = track.querySelectorAll(".carousel-item");
    if (!items.length) return 0;
    // El paso es el ancho del item + el gap (1rem = 16px por defecto)
    const gap = parseFloat(getComputedStyle(track).gap) || 16;
    return items[0].offsetWidth + gap;
}

function _getVisibleCount() {
    const track = document.getElementById("month-carousel");
    const clip  = track.parentElement; // .month-carousel-clip
    const step  = _getItemStep();
    return step > 0 ? Math.floor(clip.offsetWidth / step) : CAROUSEL_VISIBLE;
}

function _updateCarouselPosition() {
    const track = document.getElementById("month-carousel");
    const items = track.querySelectorAll(".carousel-item");
    if (!items.length) return;

    const step         = _getItemStep();
    const visibleCount = _getVisibleCount();
    const maxOffset    = Math.max(0, items.length - visibleCount);

    // Corregir offset si cambió el tamaño de pantalla
    if (carouselOffset > maxOffset) carouselOffset = maxOffset;

    // Mover el TRACK (el clip tiene overflow:hidden)
    track.style.transform = `translateX(-${carouselOffset * step}px)`;

    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");

    if (prevBtn && nextBtn) {
        const canPrev = carouselOffset > 0;
        const canNext = carouselOffset < maxOffset;

        prevBtn.style.opacity = canPrev ? "1" : "0.3";
        nextBtn.style.opacity = canNext ? "1" : "0.3";
        prevBtn.disabled = !canPrev;
        nextBtn.disabled = !canNext;

        // Ocultar solo las flechas (NO el wrapper) cuando no hay scroll
        const hasScroll = items.length > visibleCount;
        prevBtn.style.visibility = hasScroll ? "visible" : "hidden";
        nextBtn.style.visibility = hasScroll ? "visible" : "hidden";
    }
}

function _setupCarouselArrows() {
    document.getElementById("carousel-prev")?.addEventListener("click", () => {
        if (carouselOffset > 0) {
            carouselOffset--;
            _updateCarouselPosition();
        }
    });
    document.getElementById("carousel-next")?.addEventListener("click", () => {
        const visibleCount = _getVisibleCount();
        const track = document.getElementById("month-carousel");
        const items = track.querySelectorAll(".carousel-item");
        const maxOffset = Math.max(0, items.length - visibleCount);
        if (carouselOffset < maxOffset) {
            carouselOffset++;
            _updateCarouselPosition();
        }
    });

    // Recalcular si cambia el tamaño de ventana
    window.addEventListener("resize", () => {
        carouselOffset = 0;
        _updateCarouselPosition();
    });
}

// --------------------------------------------
// Navegación de meses con flechas
// --------------------------------------------
function _setupMonthsNav() {
    const nav = document.getElementById("months-nav");
    const prev = document.getElementById("months-arrow-prev");
    const next = document.getElementById("months-arrow-next");

    // Click en pestañas
    nav.querySelectorAll(".month-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            nav.querySelectorAll(".month-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            _loadMonth(parseInt(tab.dataset.index));
            tab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        });
    });

    // Flechas para desplazar la barra de meses
    prev.addEventListener("click", () => {
        nav.scrollBy({ left: -160, behavior: "smooth" });
    });
    next.addEventListener("click", () => {
        nav.scrollBy({ left: 160, behavior: "smooth" });
    });
}

// --------------------------------------------
// Skeleton screen (reemplaza el contenido anterior inmediatamente)
// --------------------------------------------
function _showSkeleton() {
    const hero     = document.getElementById("month-hero");
    const carousel = document.getElementById("month-carousel-wrapper");
    const empty    = document.getElementById("month-empty");
    const loading  = document.getElementById("month-loading");
    const skeleton = document.getElementById("month-skeleton");

    // Ocultar todo el contenido real
    hero.style.display     = "none";
    carousel.style.display = "none";
    empty.style.display    = "none";
    loading.style.display  = "none";

    // Mostrar skeleton
    if (skeleton) skeleton.style.display = "flex";
}

function _hideSkeleton() {
    const skeleton = document.getElementById("month-skeleton");
    if (skeleton) skeleton.style.display = "none";
}

// --------------------------------------------
// Lightbox
// --------------------------------------------
function _openLightbox(index) {
    lightboxIndex = index;
    zoomLevel = 1;

    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const wrap = document.getElementById("lightbox-img-wrap");
    const skeleton = document.getElementById("lightbox-skeleton");

    // Reset visual y mostrar skeleton
    img.style.opacity = "0";
    if (skeleton) skeleton.style.display = "flex";

    img.src = _buildUrl(currentPhotos[index].public_id, 1400);
    wrap.style.transform = "scale(1)";
    lb.classList.add("active");
    document.body.style.overflow = "hidden";

    _updateLightboxCounter();
    gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
}

function _closeLightbox() {
    const lb = document.getElementById("lightbox");
    gsap.to(lb, {
        opacity: 0, duration: 0.25, ease: "power2.in",
        onComplete: () => {
            lb.classList.remove("active");
            document.body.style.overflow = "";
            zoomLevel = 1;
        },
    });
}

function _navigateLightbox(dir) {
    lightboxIndex = (lightboxIndex + dir + currentPhotos.length) % currentPhotos.length;

    const img = document.getElementById("lightbox-img");
    const wrap = document.getElementById("lightbox-img-wrap");
    const skeleton = document.getElementById("lightbox-skeleton");

    zoomLevel = 1;
    wrap.style.transform = "scale(1)";

    // Mostrar skeleton y ocultar imagen actual
    img.style.opacity = "0";
    if (skeleton) skeleton.style.display = "flex";

    img.src = _buildUrl(currentPhotos[lightboxIndex].public_id, 1400);
    _updateLightboxCounter();
}

function _updateLightboxCounter() {
    document.getElementById("lightbox-counter").textContent =
        `${lightboxIndex + 1} / ${currentPhotos.length}`;
}

function _setupLightbox() {
    const img = document.getElementById("lightbox-img");
    const skeleton = document.getElementById("lightbox-skeleton");

    // Evento de carga de imagen
    img.addEventListener("load", () => {
        if (skeleton) skeleton.style.display = "none";
        gsap.to(img, { opacity: 1, duration: 0.4, ease: "power2.out" });
    });

    document.getElementById("lightbox-close").addEventListener("click", _closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", () => _navigateLightbox(-1));
    document.getElementById("lightbox-next").addEventListener("click", () => _navigateLightbox(1));

    document.getElementById("lightbox").addEventListener("click", e => {
        if (e.target.id === "lightbox") _closeLightbox();
    });

    document.getElementById("lightbox-img-wrap").addEventListener("wheel", e => {
        e.preventDefault();
        zoomLevel = Math.min(Math.max(zoomLevel - e.deltaY * 0.001, 1), 4);
        document.getElementById("lightbox-img-wrap").style.transform = `scale(${zoomLevel})`;
    }, { passive: false });

    document.addEventListener("keydown", e => {
        const lb = document.getElementById("lightbox");
        if (!lb.classList.contains("active")) return;
        if (e.key === "Escape") _closeLightbox();
        if (e.key === "ArrowLeft") _navigateLightbox(-1);
        if (e.key === "ArrowRight") _navigateLightbox(1);
    });

    let touchStartX = 0;
    const lb = document.getElementById("lightbox");
    if (lb) {
        lb.addEventListener("touchstart", e => { touchStartX = e.touches[0].clientX; });
        lb.addEventListener("touchend", e => {
            const diff = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) _navigateLightbox(diff > 0 ? 1 : -1);
        });
    }
}

// --------------------------------------------
// Animación de entrada al hacer scroll
// --------------------------------------------
function _animateGalleryEntrance() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

            tl
                .fromTo(".gallery-deco-left, .gallery-deco-right",
                    { opacity: 0, scale: 0.7, rotate: -15 },
                    { opacity: 1, scale: 1, rotate: 0, duration: 1, stagger: 0.2, ease: "back.out(1.7)" }
                )
                .fromTo(".gallery-tag",
                    { opacity: 0, y: 15 },
                    { opacity: 1, y: 0, duration: 0.6 }, "-=0.6"
                )
                .fromTo(".gallery-title",
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, duration: 0.7 }, "-=0.4"
                )
                .fromTo(".gallery-header .divider",
                    { opacity: 0, scaleX: 0 },
                    { opacity: 1, scaleX: 1, duration: 0.6 }, "-=0.5"
                )
                .fromTo(".months-nav-wrapper",
                    { opacity: 0, y: 25 },
                    { opacity: 1, y: 0, duration: 0.8 }, "-=0.3"
                )
                .add(() => { _loadMonth(0); }, "-=0.2");

            gsap.to(".gallery-deco-left", { y: -10, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
            gsap.to(".gallery-deco-right", { y: -12, duration: 3.5, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.5 });

            observer.disconnect();
        });
    }, { threshold: 0.15 });

    const section = document.getElementById("gallery");
    if (section) observer.observe(section);
}

// --------------------------------------------
// Footer navigation
// --------------------------------------------
function _setupFooterNav() {
    const main = document.getElementById("main-content");
    const navigate = (url) => {
        gsap.to(main, {
            opacity: 0, duration: 0.6, ease: "power2.inOut",
            onComplete: () => { window.location.href = url; }
        });
    };

    document.getElementById("nav-to-letter")?.addEventListener("click", () => navigate("letter.html"));
    document.getElementById("nav-to-gift")?.addEventListener("click", () => navigate("gift.html"));
}
