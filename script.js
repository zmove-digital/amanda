/* Ajuste os dados de contato aqui, se necessário. */
const SITE_CONFIG = {
  whatsapp: "5551992592619",
  defaultMessage: "Olá, Amanda! Gostaria de saber mais sobre os atendimentos."
};

const whatsappUrl = (message = SITE_CONFIG.defaultMessage) =>
  `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

// Links de WhatsApp do site
document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = whatsappUrl();
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

// Menu mobile
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  navigation.classList.toggle("open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Abrir menu");
  });
});

// Cabeçalho ganha sombra ao rolar
const header = document.querySelector(".site-header");
const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 12);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Animações de entrada ao aparecer na tela
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// FAQ: mantém uma pergunta aberta por vez
document.querySelectorAll(".faq-item").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (item.open) {
      document.querySelectorAll(".faq-item").forEach((other) => {
        if (other !== item) other.open = false;
      });
    }
  });
});

// Ano automático no rodapé
const yearElement = document.querySelector("#year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Voltar ao início com rolagem suave
document.querySelectorAll(".back-top").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});


// INSTAGRAM — CARROSSEL PERSONALIZADO

(() => {

  const posts = [

    {
      file: "post-1.jpg",
      type: "image",
      url: "https://www.instagram.com/p/DfSIcrRxhx8/",
      caption: "Em sessão conversamos muito sobre o quanto as experiências vividas nunca são em vão, mesmo quando o resultado foge do que se esperava. Cada experiência amplia nosso repertório..."
    },

    {
      file: "post-2.mp4",
      type: "video",
      url: "https://www.instagram.com/p/DbvdGJNRCNz/",
      caption: "Em sessão conversamos muito sobre o quanto as experiências vividas nunca são em vão, mesmo quando o resultado foge do que se esperava. Cada experiência amplia nosso repertório..."
    },

    {
      file: "post-3.mp4",
      type: "video",
      url: "https://www.instagram.com/p/DblpWj8SLlt/",
      caption: "Sábado de manhã, café na praia e nenhum compromisso além de estar presente. Vivemos um contexto tão treinado para a produtividade que descansar sem culpa virou quase uma habilidade a ser praticada..."
    },

    {
      file: "post-4.mp4",
      type: "video",
      url: "https://www.instagram.com/p/DbbRlVJRZkh/",
      caption: ""
    },

    {
      file: "post-5.jpg",
      type: "image",
      url: "https://www.instagram.com/p/DbD_HmzRprE/",
      caption: "Tenho um grande apreço à natureza e suas representações, estar atento ao ritmo natural e orgânico da vida é fundamental para não ser engolido por uma lógica artificial de tempo e produtividade..."
    },

    {
      file: "post-6.mp4",
      type: "video",
      url: "https://www.instagram.com/p/DavMEOPxYFP/",
      caption: "Para não esquecer que a gente tem o presente e isso é muita coisa. — não é à toa que o presente se chama presente."
    },

    {
      file: "post-7.jpg",
      type: "image",
      url: "https://www.instagram.com/p/DavGKu6xe3X/",
      caption: "Há 3 semanas habito esse espaço formulado com presença e amor. Eu passo os dias aqui às vezes tomando chá, às vezes tomando café, observo da janela como a luz se transforma de acordo com o momento do dia..."
    },

    {
      file: "post-8.jpg",
      type: "image",
      url: "https://www.instagram.com/p/DanfONiR0BF/",
      caption: "Por alguns dias apareciam trechos de entrevistas da Tamara e eu sempre assistia porque ela era sempre tão interessante, espontânea, falava com leveza e coragem sobre situações que desafiavam a sua própria segurança..."
    },

    {
      file: "post-9.jpg",
      type: "image",
      url: "https://www.instagram.com/p/DFfo8jCAA0p/?img_index=1",
      caption: "Cérebro & coração lentamente encontrando o ritmo correto."
    }

  ];

  const track = document.querySelector("#ig-track");
  const dots = document.querySelector("#ig-dots");
  const prev = document.querySelector(".ig-prev");
  const next = document.querySelector(".ig-next");

  if (!track || !dots || !prev || !next) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // CRIAÇÃO DAS PUBLICAÇÕES

  posts.forEach((post, index) => {

    const card = document.createElement("a");

    card.className = "ig-post";
    card.href = post.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    card.setAttribute(
      "aria-label",
      `Ver publicação ${index + 1} no Instagram`
    );

    let media;

    if (post.type === "video") {

      media = document.createElement("video");

      media.src = `assets/instagram/${post.file}`;
      media.muted = true;
      media.defaultMuted = true;
      media.loop = true;
      media.playsInline = true;
      media.preload = "metadata";

      media.setAttribute("muted", "");
      media.setAttribute("playsinline", "");
      media.setAttribute("aria-hidden", "true");

    } else {

      media = document.createElement("img");

      media.src = `assets/instagram/${post.file}`;
      media.alt = `Publicação ${index + 1} de Amanda Casagrande`;
      media.loading = "lazy";

    }

    card.appendChild(media);

    // ÍCONE DE REEL

    if (post.type === "video") {

      const icon = document.createElement("span");
      icon.className = "ig-media-icon";
      icon.setAttribute("aria-hidden", "true");

      icon.innerHTML = `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5"/>
          <path d="M3 9h18M8 3l4 6M15 3l4 6"/>
          <path d="M10 12l5 3-5 3Z"
                fill="currentColor"
                stroke="none"/>
        </svg>
      `;

      card.appendChild(icon);

    }

    // LEGENDA

    const overlay = document.createElement("div");
    overlay.className = "ig-overlay";

    if (post.caption) {

      const caption = document.createElement("p");
      caption.className = "ig-caption";

      const maxLength = 220;

      caption.textContent =
        post.caption.length > maxLength
          ? post.caption.slice(0, maxLength)
              .replace(/\s+\S*$/, "") + "..."
          : post.caption;

      overlay.appendChild(caption);

    }

    const readMore = document.createElement("span");

    readMore.className = "ig-read-more";
    readMore.textContent = "Ver publicação ↗";

    overlay.appendChild(readMore);
    card.appendChild(overlay);

    // CELULAR: PRIMEIRO TOQUE MOSTRA A LEGENDA

    card.addEventListener("click", (event) => {

      if (window.matchMedia("(hover: none)").matches) {

        if (!card.classList.contains("show-caption")) {

          event.preventDefault();

          track.querySelectorAll(".ig-post").forEach((other) => {
            other.classList.remove("show-caption");
          });

          card.classList.add("show-caption");

        }

      }

    });

    track.appendChild(card);

  });

  // REPRODUÇÃO DOS REELS VISÍVEIS

  const videos = track.querySelectorAll("video");
  const visibleVideos = new Set();

  function updateVideos() {

    videos.forEach((video) => {

      if (
        visibleVideos.has(video) &&
        !document.hidden &&
        !reducedMotion.matches
      ) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }

    });

  }

  if ("IntersectionObserver" in window) {

    const videoObserver = new IntersectionObserver((entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting && entry.intersectionRatio >= .6) {
          visibleVideos.add(entry.target);
        } else {
          visibleVideos.delete(entry.target);
        }

      });

      updateVideos();

    }, { threshold: [0, .6, 1] });

    videos.forEach((video) => videoObserver.observe(video));

  }

  document.addEventListener("visibilitychange", updateVideos);
  reducedMotion.addEventListener("change", updateVideos);

  // NAVEGAÇÃO DO CARROSSEL

  function getStep() {

    const card = track.querySelector(".ig-post");

    const gap =
      parseFloat(getComputedStyle(track).columnGap) || 0;

    return card.getBoundingClientRect().width + gap;

  }

  function getMaxIndex() {

    const maxScroll = track.scrollWidth - track.clientWidth;

    return Math.max(
      0,
      Math.ceil(maxScroll / getStep() - .01)
    );

  }

  function goTo(index) {

    track.scrollTo({
      left: Math.min(
        index * getStep(),
        track.scrollWidth - track.clientWidth
      ),
      behavior: reducedMotion.matches ? "instant" : "smooth"
    });

  }

  function currentIndex() {

    return Math.min(
      getMaxIndex(),
      Math.round(track.scrollLeft / getStep())
    );

  }

  function updateControls() {

    const index = currentIndex();

    dots.querySelectorAll(".ig-dot").forEach((dot, i) => {

      dot.classList.toggle("active", i === index);

      if (i === index) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }

    });

    prev.disabled = track.scrollLeft <= 2;

    next.disabled =
      track.scrollLeft >=
      track.scrollWidth - track.clientWidth - 2;

  }

  function createDots() {

    dots.innerHTML = "";

    const total = getMaxIndex() + 1;

    for (let i = 0; i < total; i++) {

      const dot = document.createElement("button");

      dot.type = "button";
      dot.className = "ig-dot";

      dot.setAttribute(
        "aria-label",
        `Ir para posição ${i + 1}`
      );

      dot.addEventListener("click", () => goTo(i));

      dots.appendChild(dot);

    }

    updateControls();

  }

  prev.addEventListener("click", () => {
    goTo(Math.max(0, currentIndex() - 1));
  });

  next.addEventListener("click", () => {
    goTo(Math.min(getMaxIndex(), currentIndex() + 1));
  });

  track.addEventListener("scroll", () => {

    updateControls();

    track.querySelectorAll(".show-caption").forEach((card) => {
      card.classList.remove("show-caption");
    });

  }, { passive: true });

  window.addEventListener("resize", createDots);

  createDots();

})();
