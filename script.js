/* =========================================================
   CONFIGURATION PERSONNALISABLE
   Centralise tes médias, infos pratiques, avis Airbnb
   et ton numéro pour l'envoi de l'avis final.
   ========================================================= */
const CONFIG = {
  // Verrouillage anti-triche (heure de Paris, 31 décembre 2026 à 00h00)
  lockEnabled: false,
  unlockDate: "2026-12-31T00:00:00+01:00",

  // Numéro international sans '+' (ex: "33612345678"), ou "" pour choisir le contact à l'envoi
  phoneNumber: "33652746939",

  audioSrc: "assets/audio/ambiance.mp3",
  homeAddress: "Louviers, 27400, France",

  logement: {
    name: "Studio 40 m² sur jardin arboré",
    address: "14 Rue Pasteur, 94550 Chevilly-Larue, France",
    rating: "4,81 ★",
    reviewCount: 212,
    description:
      "La tuture reste posée et Paris est accessible en ~40–45 min.",
    // Horaires convenus avec l'hôte
    practical: {
      checkIn: "Dès 13h",   // ex: "Dès 15h00"
      checkOut: "Avant 14h"   // ex: "Avant 11h00"
    },
    photos: [
      { src: "assets/images/logement-1.jpg", caption: "Le jardin arboré du studio" },
      { src: "assets/images/logement-2.jpg", caption: "L'espace de vie" },
      { src: "assets/images/logement-3.jpg", caption: "Notre coin nuit pour bien récupérer" }
    ],
    reviews: [
      {
        text: "J'ai à nouveau passé un excellent séjour à Chevilly-Larue chez Philippe, je recommande !",
        author: "Valentin • Séjour d'une nuit"
      },
      {
        text: "Séjour très agréable avec un hôte aux petits soins. Merci !",
        author: "Joël • Séjour de quelques nuits"
      }
    ]
  },

  // Cartes visuelles (1 lieu = 1 image + badges + 1 phrase + lien Maps)
  spotsTourEiffel: [
    {
      title: "Esplanade du Trocadéro",
      img: "assets/images/spot-trocadero.jpg",
      fallbackIcon: "🗼",
      badges: ["Vue royale", "Gratuit", "Extérieur"],
      desc: "L'angle classique grand spectacle pour une photo de profil face à toute la tour.",
      mapsDest: "Esplanade du Trocadéro, Paris",
      mode: "walking",
      btnLabel: "📍 Y aller"
    },
    {
      title: "Pont de Bir-Hakeim",
      img: "assets/images/spot-bir-hakeim.jpg",
      fallbackIcon: "🎬",
      badges: ["Ambiance ciné", "Abrité", "Gratuit"],
      desc: "Les colonnes métalliques en perspective avec la Tour Eiffel juste derrière.",
      mapsDest: "Pont de Bir-Hakeim, Paris",
      mode: "walking",
      btnLabel: "📍 Y aller"
    },
    {
      title: "Rue de l'Université",
      img: "assets/images/spot-universite.jpg",
      fallbackIcon: "📸",
      badges: ["Iconique", "Calme", "Gratuit"],
      desc: "La petite rue pavée où la tour surgit entre deux immeubles haussmanniens.",
      mapsDest: "228 Rue de l'Université, Paris",
      mode: "walking",
      btnLabel: "📍 Y aller"
    }
  ],

  marchesNoel: [
    {
      title: "Marché des Tuileries",
      img: "assets/images/marche-tuileries.jpg",
      fallbackIcon: "🎄",
      badges: ["Ferme tôt le 31 (~19h30)", "Vin & marrons", "Ouvert le 1er"],
      desc: "Chalets illuminés, grande roue et stands gourmands : idéal en fin d'aprem avant 19h !",
      mapsDest: "Jardin des Tuileries, Paris",
      mode: "transit",
      btnLabel: "📍 Y aller"
    },
    {
      title: "Village de Noël Tour Eiffel",
      img: "assets/images/marche-champ-mars.jpg",
      fallbackIcon: "🌰",
      badges: ["Quai Jacques-Chirac", "Vue tour", "Avant ~19h le 31"],
      desc: "Chalets gourmands au pied de la Tour Eiffel pour attraper marrons chauds et vin chaud.",
      mapsDest: "Quai Jacques Chirac, Paris",
      mode: "walking",
      btnLabel: "📍 Y aller"
    }
  ],

  optionsMinuit: [
    {
      title: "Arc de Triomphe",
      img: "assets/images/minuit-arc.jpg",
      fallbackIcon: "🎆",
      badges: ["Feu d'artifice officiel", "Grande foule"],
      desc: "Le show du 31 décembre sur les Champs-Élysées pour le vrai décompte de minuit.",
      mapsDest: "Arc de Triomphe, Paris",
      mode: "transit",
      btnLabel: "🎆 Cap Champs-Élysées"
    },
    {
      title: "Pont Alexandre III",
      img: "assets/images/minuit-alexandre.jpg",
      fallbackIcon: "✨",
      badges: ["Plan B calme", "Vue dégagée"],
      desc: "Plus d'air pour profiter des lumières sur la Seine et du scintillement à distance.",
      mapsDest: "Pont Alexandre III, Paris",
      mode: "walking",
      btnLabel: "✨ Y aller"
    }
  ],

  ideesJour1: [
    {
      title: "Musée de l'Illusion",
      img: "assets/images/j1-illusion.jpg",
      fallbackIcon: "🌀",
      badges: ["Intérieur", "Ludique", "Souvent ouvert"],
      desc: "Salles renversées, trompe-l'œil et photos drôles à Châtelet (horaires à vérifier le jour J).",
      mapsDest: "Musée de l'Illusion, Paris",
      mode: "transit",
      btnLabel: "📍 Y aller"
    },
    {
      title: "Paradox Museum",
      img: "assets/images/j1-paradox.jpg",
      fallbackIcon: "🪞",
      badges: ["Intérieur", "Insolite", "Opéra"],
      desc: "Un parcours immersif plein de surprises visuelles, idéal pour s'amuser sans réfléchir.",
      mapsDest: "Paradox Museum Paris",
      mode: "transit",
      btnLabel: "📍 Y aller"
    },
    {
      title: "Aquarium de Paris",
      img: "assets/images/j1-aquarium.jpg",
      fallbackIcon: "🐠",
      badges: ["Intérieur", "Apaisant", "Trocadéro"],
      desc: "Bassins calmes, requins et méduses à deux pas du Trocadéro pour une sortie douce.",
      mapsDest: "Aquarium de Paris",
      mode: "transit",
      btnLabel: "📍 Y aller"
    },
    {
      title: "Croisière sur la Seine",
      img: "assets/images/j1-croisiere.jpg",
      fallbackIcon: "🚤",
      badges: ["Effort : léger", "Au chaud"],
      desc: "On s'assoit tranquillement pendant que les monuments illuminés défilent sous nos yeux.",
      mapsDest: "Vedettes de Paris, Port de Suffren",
      mode: "transit",
      btnLabel: "📍 Embarcadère"
    },
    {
      title: "Montmartre & Sacré-Cœur",
      img: "assets/images/j1-montmartre.jpg",
      fallbackIcon: "🎨",
      badges: ["Gratuit", "Balade libre"],
      desc: "Flânerie sans horaire, petites ruelles et pause chocolat chaud avec vue sur Paris.",
      mapsDest: "Basilique du Sacré-Cœur de Montmartre, Paris",
      mode: "transit",
      btnLabel: "📍 Y aller"
    },
    {
      title: "Mode Couette & Chill",
      img: "assets/images/j1-chill.jpg",
      fallbackIcon: "🛋️",
      badges: ["Zéro effort", "100 % validé"],
      desc: "Batterie faible ? On reste bien au chaud avec un film et un truc livré.",
      mapsDest: "",
      btnLabel: ""
    }
  ],

  ideesJour2: [
    {
      title: "Musée des Arts et Métiers",
      img: "assets/images/j2-arts-metiers.jpg",
      fallbackIcon: "⚙️",
      badges: ["Science", "Intérieur", "Coup de cœur"],
      desc: "Pendule de Foucault, automates et avions suspendus dans une ancienne église.",
      mapsDest: "Musée des Arts et Métiers, Paris",
      mode: "transit",
      btnLabel: "📍 Y aller"
    },
    {
      title: "Grande Galerie de l'Évolution",
      img: "assets/images/j2-galerie-evolution.jpg",
      fallbackIcon: "🦕",
      badges: ["Science", "Immersif", "Calme"],
      desc: "Une grande nef lumineuse au Jardin des Plantes pour explorer le vivant autrement.",
      mapsDest: "Grande Galerie de l'Évolution, Paris",
      mode: "transit",
      btnLabel: "📍 Y aller"
    },
    {
      title: "Science Expériences (Bercy)",
      img: "assets/images/j2-etincelles.jpg",
      fallbackIcon: "🪐",
      badges: ["Science", "Immersif", "Direct Ligne 14"],
      desc: "Parcours scientifique interactif (espace, abysses, physique) ouvert le 2 janvier de 10h à 20h.",
      mapsDest: "Science Expériences, 16 Cour Saint-Émilion, Paris",
      mode: "transit",
      btnLabel: "📍 Y aller"
    },
    {
      title: "Jardins de Versailles",
      img: "assets/images/j2-versailles.jpg",
      fallbackIcon: "👑",
      badges: ["Sur la route", "Gratuit en hiver"],
      desc: "Une grande bouffée d'air royal avant de reprendre la route vers la Normandie.",
      mapsDest: "Jardins du Château de Versailles",
      mode: "driving",
      btnLabel: "🚗 Y aller"
    },
    {
      title: "Château-Gaillard (Les Andelys)",
      img: "assets/images/j2-chateau-gaillard.jpg",
      fallbackIcon: "🏰",
      badges: ["Panorama libre", "Sur la route"],
      desc: "Basse-cour et vue imprenable sur la Seine accessibles gratuitement (intérieur du donjon fermé en hiver).",
      mapsDest: "Château-Gaillard, Les Andelys",
      mode: "driving",
      btnLabel: "🚗 Y aller"
    },
    {
      title: "Retour direct à Louviers",
      img: "assets/images/j2-retour-louviers.jpg",
      fallbackIcon: "🏡",
      badges: ["Sans détour", "Playlist voiture"],
      desc: "Cap directement à la maison pour se poser tranquille au chaud.",
      mapsDest: "Louviers, 27400, France",
      mode: "driving",
      btnLabel: "🚗 Rentrer"
    }
  ]
};

/* =========================================================
   UTILITAIRES & STOCKAGE LOCAL
   ========================================================= */
const STORAGE_KEY = "paris_2027_roadmap_v2";
let currentStepIndex = 0;
let stopFireworksFn = null;
let stopSparkleTimerFn = null;
const lightboxState = { group: [], index: 0 };

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { visited: [], rating: 0, comment: "" };
  } catch {
    return { visited: [], rating: 0, comment: "" };
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Stockage désactivé
  }
}

function mapsDirUrl(destination, mode = "driving") {
  const params = new URLSearchParams({ api: "1", destination, travelmode: mode });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function mapsSearchUrl(query) {
  const params = new URLSearchParams({ api: "1", query });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

function wazeUrl(destination) {
  return `https://waze.com/ul?q=${encodeURIComponent(destination)}&navigate=yes`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add("hidden"), 2500);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function copyText(text, label) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(`✅ ${label} copié`),
      () => showToast(text)
    );
  } else {
    showToast(text);
  }
}

/* =========================================================
   VERROUILLAGE ANTI-TRICHE (HEURE RÉELLE DU SERVEUR)
   ========================================================= */
const lockState = {
  locked: CONFIG.lockEnabled,
  verified: false,
  serverTimeAtSync: null,
  perfAtSync: 0,
  unlockMs: new Date(CONFIG.unlockDate).getTime(),
  timerId: null
};

async function fetchRealServerTime() {
  // 1. Heure officielle du serveur GitHub Pages (insensible à l'heure du téléphone)
  if (location.protocol === "http:" || location.protocol === "https:") {
    try {
      const res = await fetch(`${location.pathname}?_t=${Date.now()}_${Math.random()}`, {
        method: "HEAD",
        cache: "no-store"
      });
      const dateHeader = res.headers.get("Date");
      if (dateHeader) {
        const parsed = Date.parse(dateHeader);
        if (!Number.isNaN(parsed)) return parsed;
      }
    } catch {
      // Secours ci-dessous
    }
  }

  // 2. API publique d'heure en secours (utile aussi en test local)
  try {
    const res = await fetch("https://timeapi.io/api/time/current/zone?timeZone=Europe/Paris", {
      cache: "no-store"
    });
    if (res.ok) {
      const data = await res.json();
      if (data.dateTime) {
        const parsed = Date.parse(`${data.dateTime}+01:00`);
        if (!Number.isNaN(parsed)) return parsed;
      }
    }
  } catch {
    // Hors ligne ou bloqué
  }

  return null;
}

function getRealNowMs() {
  if (!lockState.verified) return null;
  // performance.now() ne saute pas si on change la date/heure du téléphone
  return lockState.serverTimeAtSync + (performance.now() - lockState.perfAtSync);
}

function setLockedUI(isLocked) {
  lockState.locked = isLocked;
  const countdownEl = document.getElementById("lock-countdown");
  const lockBadge = document.getElementById("car-lock-badge");
  const startCarBtn = document.getElementById("start-car-btn");
  const ctaText = document.getElementById("car-cta-text");
  const infoBtn = document.getElementById("info-btn");

  countdownEl.classList.toggle("hidden", !isLocked);
  lockBadge.classList.toggle("hidden", !isLocked);
  startCarBtn.classList.toggle("locked", isLocked);
  infoBtn.classList.toggle("hidden", isLocked);

  if (ctaText) {
    ctaText.textContent = isLocked
      ? "Départ verrouillé jusqu'au 31 déc."
      : "Clique sur la voiture pour démarrer";
  }
}

function renderCountdownDigits(msLeft) {
  const totalSec = Math.max(0, Math.floor(msLeft / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;

  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
}

async function syncServerClock() {
  const label = document.getElementById("lock-countdown-label");
  const serverMs = await fetchRealServerTime();

  if (serverMs === null) {
    // Mode avion ou hors-ligne : on reste verrouillé (pas de triche possible)
    lockState.verified = false;
    if (label) label.textContent = "🔒 Connexion requise pour vérifier la date";
    return;
  }

  lockState.serverTimeAtSync = serverMs;
  lockState.perfAtSync = performance.now();
  lockState.verified = true;
  if (label) label.textContent = "🔒 Départ verrouillé jusqu'au 31 décembre";

  const remaining = lockState.unlockMs - getRealNowMs();
  if (remaining <= 0) {
    if (lockState.timerId) clearInterval(lockState.timerId);
    setLockedUI(false);
  } else {
    setLockedUI(true);
    renderCountdownDigits(remaining);
  }
}

function initCountdownLock() {
  if (!CONFIG.lockEnabled) {
    setLockedUI(false);
    return;
  }

  // Verrouillé immédiatement dès le chargement le temps de vérifier le serveur
  setLockedUI(true);
  syncServerClock();

  lockState.timerId = setInterval(() => {
    const nowMs = getRealNowMs();
    if (nowMs === null) return;

    const remaining = lockState.unlockMs - nowMs;
    if (remaining <= 0) {
      clearInterval(lockState.timerId);
      setLockedUI(false);
      showToast("🎉 C'est le 31 décembre ! Tu peux cliquer sur la voiture !");
    } else {
      renderCountdownDigits(remaining);
    }
  }, 1000);

  // Resynchronise l'heure serveur quand elle rouvre l'onglet sur son téléphone
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && lockState.locked && CONFIG.lockEnabled) {
      syncServerClock();
    }
  });
}
/* =========================================================
   DÉFINITION DES ÉTAPES DE LA ROADMAP
   ========================================================= */
const ROADMAP_STEPS = [
  {
    id: "qg",
    dayDivider: "Jeudi 31 décembre — Le grand départ",
    dayTag: "31 déc. • Après-midi",
    icon: "🏡",
    title: "Notre refuge",
    subtitle: "Trajet depuis Louviers & photos du studio",
    align: "left"
  },
  {
    id: "depart-paris",
    dayTag: "31 déc. • Fin d'après-midi",
    icon: "🚇",
    title: "Départ pour Paris !",
    subtitle: "La 208 reste posée, cap sur la Tour Eiffel",
    align: "right"
  },
  {
    id: "tour-eiffel",
    dayTag: "31 déc. • Soirée",
    icon: "📸",
    title: "Tour Eiffel & Shooting",
    subtitle: "Faisons des photos comme de bons touristes",
    align: "left"
  },
  {
    id: "marche-repas",
    dayTag: "31 déc. • Soirée gourmande",
    icon: "🍷",
    title: "Marché de Noël & Repas",
    subtitle: "Marrons chauds, vin chaud & miam",
    align: "right"
  },
  {
    id: "minuit",
    dayTag: "31 déc. → 1er janv. • 00h00",
    icon: "🎆",
    title: "Bonne Année 2027 !",
    subtitle: "Arc de Triomphe, Plan B & retour de nuit",
    align: "center",
    isMidnight: true
  },
  {
    id: "jour-1",
    dayDivider: "Vendredi 1er janvier — Mode douceur",
    dayTag: "1er janv. • Journée libre",
    icon: "🥐",
    title: "Douceur & Liberté",
    subtitle: "6 cartes à swiper ou tirage au sort",
    align: "left"
  },
  {
    id: "jour-2",
    dayDivider: "Samedi 2 janvier — Curiosité & retour",
    dayTag: "2 janv. • Dernier chapitre",
    icon: "🔬",
    title: "Science & Route du retour",
    subtitle: "Musées scientifiques ou pause sur le chemin",
    align: "right"
  },
  {
    id: "louviers-avis",
    dayDivider: "Retour à la maison",
    dayTag: "Fin du séjour • Louviers",
    icon: "⭐",
    title: "Ton avis sur le séjour",
    subtitle: "Combien d'étoiles pour ce Nouvel An ?",
    align: "center"
  }
];

/* =========================================================
   COMPOSANTS VISUELS RÉUTILISABLES (CARROUSEL & CARTES)
   ========================================================= */
function renderPlaceCarousel(groupId, heading, items) {
  const cardsHtml = items
    .map((item, idx) => {
      const badgesHtml = (item.badges || [])
        .map((b, bi) => `<span class="chip ${bi === 0 ? "gold" : ""}">${escapeHtml(b)}</span>`)
        .join("");
      const actionHtml = item.mapsDest
        ? `<div class="place-actions">
             <a class="btn btn-gold btn-sm" href="${mapsDirUrl(item.mapsDest, item.mode || "transit")}" target="_blank" rel="noopener">${escapeHtml(item.btnLabel || "📍 Y aller")}</a>
           </div>`
        : "";
      return `
        <article class="place-card" data-carousel-card>
          <div class="place-media" data-lb-group="${groupId}" data-lb-index="${idx}" data-lb-src="${escapeHtml(item.img)}" data-lb-caption="${escapeHtml(item.title)}">
            <img
              src="${escapeHtml(item.img)}"
              alt="${escapeHtml(item.title)}"
              loading="lazy"
              data-fallback-icon="${escapeHtml(item.fallbackIcon || "✨")}"
              data-fallback-label="${escapeHtml(item.img)}"
            />
            <span class="place-zoom-pill">🔍</span>
          </div>
          <div class="place-body">
            <h5 class="place-title">${escapeHtml(item.title)}</h5>
            <div class="chips-row">${badgesHtml}</div>
            <p class="place-desc">${escapeHtml(item.desc)}</p>
            ${actionHtml}
          </div>
        </article>`;
    })
    .join("");

  const dotsHtml = items
    .map(
      (_, i) =>
        `<button class="carousel-dot ${i === 0 ? "active" : ""}" type="button" data-dot-index="${i}" aria-label="Carte ${i + 1}"></button>`
    )
    .join("");

  return `
    <section class="carousel-section" data-carousel-group="${groupId}">
      <div class="carousel-header">
        <h4 class="carousel-title">${heading}</h4>
        <span class="carousel-hint">Glisse →</span>
      </div>
      <div class="carousel-viewport">
        <button class="carousel-arrow prev" type="button" data-carousel-dir="-1" aria-label="Précédent">‹</button>
        <div class="carousel-track">${cardsHtml}</div>
        <button class="carousel-arrow next" type="button" data-carousel-dir="1" aria-label="Suivant">›</button>
      </div>
      ${items.length > 1 ? `<div class="carousel-dots">${dotsHtml}</div>` : ""}
    </section>
  `;
}

function renderPolaroidCarousel(groupId, photos) {
  const cardsHtml = photos
    .map(
      (p, idx) => `
      <div class="polaroid-card" data-carousel-card>
        <div class="polaroid-photo-box" data-lb-group="${groupId}" data-lb-index="${idx}" data-lb-src="${escapeHtml(p.src)}" data-lb-caption="${escapeHtml(p.caption)}">
          <img
            src="${escapeHtml(p.src)}"
            alt="${escapeHtml(p.caption)}"
            loading="lazy"
            data-fallback-icon="🏡"
            data-fallback-label="${escapeHtml(p.src)}"
          />
        </div>
        <div class="polaroid-caption">${escapeHtml(p.caption)}</div>
      </div>`
    )
    .join("");

  const dotsHtml = photos
    .map(
      (_, i) =>
        `<button class="carousel-dot ${i === 0 ? "active" : ""}" type="button" data-dot-index="${i}" aria-label="Photo ${i + 1}"></button>`
    )
    .join("");

  return `
    <section class="carousel-section" data-carousel-group="${groupId}">
      <div class="carousel-header">
        <h4 class="carousel-title">✨ Aperçu du studio (${CONFIG.logement.rating} • ${CONFIG.logement.reviewCount} avis)</h4>
        <span class="carousel-hint">Glisse →</span>
      </div>
      <div class="carousel-viewport">
        <button class="carousel-arrow prev" type="button" data-carousel-dir="-1" aria-label="Précédent">‹</button>
        <div class="carousel-track">${cardsHtml}</div>
        <button class="carousel-arrow next" type="button" data-carousel-dir="1" aria-label="Suivant">›</button>
      </div>
      <div class="carousel-dots">${dotsHtml}</div>
    </section>
  `;
}

/* =========================================================
   CONTENU DES MODALES PAR ÉTAPE
   ========================================================= */
function getStepContent(stepId) {
  switch (stepId) {
    case "qg": {
      const { address, description, photos, reviews } = CONFIG.logement;
      const reviewsHtml = reviews
        .map(
          (r) => `
          <div class="review-item">
            <p>« ${escapeHtml(r.text)} »</p>
            <span class="review-author">${escapeHtml(r.author)}</span>
          </div>`
        )
        .join("");

      return `
        <div class="info-card highlight-gold">
          <h4>🚗 Cap sur notre refuge</h4>
          <p><strong>${escapeHtml(address)}</strong><br />${escapeHtml(description)}</p>
          <div class="btn-row">
            <a class="btn btn-gold" href="${mapsDirUrl(address, "driving")}" target="_blank" rel="noopener">📍 Google Maps</a>
            <a class="btn btn-glass" href="${wazeUrl(address)}" target="_blank" rel="noopener">🧭 Waze</a>
            <button class="btn btn-glass" type="button" data-copy="${escapeHtml(address)}" data-copy-label="Adresse">📋 Copier</button>
          </div>
        </div>

        ${renderPolaroidCarousel("studio", photos)}

        <div class="info-card">
          <h4>💬 Quelques avis voyageurs</h4>
          ${reviewsHtml}
        </div>
      `;
    }

    case "depart-paris": {
      return `
        <div class="info-card highlight-gold">
          <h4>🚇 Aller vers la Tour Eiffel (~40–45 min)</h4>
          <p style="margin-bottom:8px;">Bonus du 31 décembre : les transports en Île-de-France sont généralement gratuits dès <strong>17h00</strong>.</p>
          <div class="transit-timeline">
            <div class="transit-stop">
              <div class="transit-node">🏡</div>
              <span class="transit-stop-name">Studio</span>
              <span class="transit-stop-time">Départ</span>
            </div>
            <div class="transit-connector"></div>
            <div class="transit-stop">
              <div class="transit-node line-t7">T7</div>
              <span class="transit-stop-name">Moulin Vert</span>
              <span class="transit-stop-time">~5 min</span>
            </div>
            <div class="transit-connector"></div>
            <div class="transit-stop">
              <div class="transit-node line-m14">M14</div>
              <span class="transit-stop-name">Chevilly → BFM</span>
              <span class="transit-stop-time">~15 min</span>
            </div>
            <div class="transit-connector"></div>
            <div class="transit-stop">
              <div class="transit-node line-rerc">RER C</div>
              <span class="transit-stop-name">Champ de Mars</span>
              <span class="transit-stop-time">~15 min</span>
            </div>
          </div>
          <div class="btn-row">
            <a class="btn btn-gold" href="${mapsDirUrl("Tour Eiffel, Paris", "transit")}" target="_blank" rel="noopener">🚆 Itinéraire temps réel (Maps)</a>
          </div>
        </div>
      `;
    }

    case "tour-eiffel": {
      return `
        ${renderPlaceCarousel("spots-pdp", "📸 Choisis ton spot photo", CONFIG.spotsTourEiffel)}
      `;
    }

    case "marche-repas": {
      return `
        ${renderPlaceCarousel("marches", "🌰 Marrons chauds & Vin chaud", CONFIG.marchesNoel)}

        <div class="info-card">
          <h4>🍽️ On mange quoi ce soir ?</h4>
          <div class="tabs-bar" role="tablist">
            <button class="tab-btn active" type="button" data-food-tab="resto">🍽️ Resto</button>
            <button class="tab-btn" type="button" data-food-tab="fast">🍔 Fast-food</button>
            <button class="tab-btn" type="button" data-food-tab="grignote">🥨 Grignotage</button>
          </div>
          <div id="food-tab-content" class="tab-panel">
            ${getFoodTabHtml("resto")}
          </div>
        </div>
      `;
    }

    case "minuit": {
      return `
        ${renderPlaceCarousel("minuit", "🎆 Le décompte de minuit", CONFIG.optionsMinuit)}

        <div class="info-card highlight-gold">
          <h4>🎇 Ambiance 2027</h4>
          <p>Un an de plus avec toi et déjà tant de souvenirs, hâte d'en créer tout plein d'autres !</p>
          <div class="btn-row">
            <button id="relaunch-fireworks-btn" class="btn btn-gold" type="button">🎆 Relancer le feu d'artifice</button>
            <a class="btn btn-glass" href="${mapsDirUrl(CONFIG.logement.address, "transit")}" target="_blank" rel="noopener">🏠 Rentrer au studio</a>
          </div>
        </div>
      `;
    }

    case "jour-1": {
      return `
        <div class="info-card highlight-gold">
          <h4>🛌 Matinée libre — zéro réveil</h4>
          <p>On décolle quand on veut. Voici 6 pistes séparées pour l'après-midi.</p>
          <div class="btn-row">
            <button class="btn btn-gold" type="button" data-random-group="day1">🎲 Tire au sort</button>
            <a class="btn btn-glass" href="${mapsSearchUrl("restaurant ouvert autour de moi")}" target="_blank" rel="noopener">🍴 Restos ouverts proches</a>
          </div>
        </div>

        ${renderPlaceCarousel("day1", "Idées du 1er janvier", CONFIG.ideesJour1)}
      `;
    }

    case "jour-2": {
      return `
        <div class="info-card highlight-gold">
          <h4>🔬 Dernier chapitre — Science ou pause nature</h4>
          <p>La plupart des musées rouvrent le 2 janvier : parfait pour une sortie scientifique avant de reprendre la route.</p>
          <div class="btn-row">
            <button class="btn btn-gold" type="button" data-random-group="day2">🎲 Tire au sort</button>
          </div>
        </div>

        ${renderPlaceCarousel("day2", "Idées du 2 janvier", CONFIG.ideesJour2)}
      `;
    }

    case "louviers-avis": {
      const state = loadState();
      const starsHtml = [1, 2, 3, 4, 5]
        .map(
          (n) =>
            `<button class="star-btn ${state.rating >= n ? "active" : ""}" type="button" data-star="${n}" aria-label="${n} étoile${n > 1 ? "s" : ""}">★</button>`
        )
        .join("");

      return `
        <div class="info-card highlight-gold rating-box">
          <h4>⭐ Bien rentrés à Louviers !</h4>
          <p>Verdict officiel : combien d'étoiles pour ce Nouvel An ensemble (et ton guide) ?</p>
          <div class="stars-row">${starsHtml}</div>
          <div id="rating-feedback" class="rating-feedback">${getRatingMessage(state.rating)}</div>
          <textarea
            id="review-textarea"
            class="review-textarea"
            placeholder="Ton moment préféré, un petit mot, ou ce qu'on refait la prochaine fois..."
          >${escapeHtml(state.comment || "")}</textarea>
          <div class="btn-row" style="justify-content:center; margin-top:14px;">
            <button id="send-sms-btn" class="btn btn-gold" type="button">💬 SMS</button>
            <button id="send-wa-btn" class="btn btn-glass" type="button">📱 WhatsApp</button>
            <button id="open-souvenir-btn" class="btn btn-glass" type="button">🖼️ Carte souvenir</button>
          </div>
        </div>
      `;
    }

    default:
      return "";
  }
}

function getFoodTabHtml(tab) {
  if (tab === "resto") {
    return `
      <p>Se poser au chaud autour d'une vraie assiette.</p>
      <div class="btn-row">
        <a class="btn btn-gold" href="${mapsSearchUrl("brasserie crêperie ouverte autour de moi")}" target="_blank" rel="noopener">🍽️ Trouver autour de nous</a>
      </div>
    `;
  }
  if (tab === "fast") {
    return `
      <p>Rapide et chaud pour rester dehors un max.</p>
      <div class="btn-row">
        <a class="btn btn-gold" href="${mapsSearchUrl("burger street food ouvert autour de moi")}" target="_blank" rel="noopener">🍔 Fast-food proche</a>
      </div>
    `;
  }
  return `<p>Marrons chauds, crêpes, gaufres et vin chaud directement aux chalets.</p>`;
}

function getRatingMessage(rating) {
  const messages = {
    1: "Aïe…",
    2: "Peut mieux faire.",
    3: "Un bon moment",
    4: "Super séjour !",
    5: "5/5 — Validé à 1000 %, vivement la prochaine aventure ensemble ♥️"
  };
  return messages[rating] || "Clique sur les étoiles pour noter le séjour";
}

/* =========================================================
   RENDU DE LA ROADMAP & DU CHEMIN SINUEUX SVG
   ========================================================= */
function renderRoadmap() {
  const container = document.getElementById("roadmap-nodes");
  const state = loadState();
  container.innerHTML = "";

  ROADMAP_STEPS.forEach((step, index) => {
    if (step.dayDivider) {
      const divider = document.createElement("div");
      divider.className = "day-divider";
      divider.textContent = step.dayDivider;
      container.appendChild(divider);
    }

    const row = document.createElement("div");
    row.className = `roadmap-row align-${step.align}`;
    row.style.animationDelay = `${index * 0.07}s`;

    const isVisited = state.visited.includes(step.id);

    row.innerHTML = `
      <button
        class="node-btn ${step.isMidnight ? "highlight-midnight" : ""}"
        type="button"
        data-step-id="${step.id}"
        aria-label="Ouvrir l'étape ${index + 1} : ${step.title}"
      >
        <span>${step.icon}</span>
        <span class="node-number">${index + 1}</span>
        ${isVisited ? '<span class="node-visited-dot" title="Étape consultée">✓</span>' : ""}
      </button>

      <button class="node-label-card" type="button" data-step-id="${step.id}">
        <span class="node-label-tag">${step.dayTag}</span>
        <h3 class="node-label-title">${step.title}</h3>
        <p class="node-label-sub">${step.subtitle}</p>
      </button>
    `;

    container.appendChild(row);
  });

  container.querySelectorAll("[data-step-id]").forEach((el) => {
    el.addEventListener("click", () => openStepModal(el.dataset.stepId));
  });

  requestAnimationFrame(drawRoadmapPath);
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(drawRoadmapPath));
  }
}

function drawRoadmapPath() {
  const track = document.getElementById("roadmap-track");
  const svg = document.getElementById("roadmap-svg");
  const buttons = Array.from(track.querySelectorAll(".node-btn"));
  if (buttons.length < 2) return;

  const trackRect = track.getBoundingClientRect();
  if (!trackRect.width || !trackRect.height) return;
  svg.setAttribute("viewBox", `0 0 ${trackRect.width} ${trackRect.height}`);

  const points = buttons.map((btn) => {
    const r = btn.getBoundingClientRect();
    return { x: r.left - trackRect.left + r.width / 2, y: r.top - trackRect.top + r.height / 2 };
  });

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    const midY = (p1.y + p2.y) / 2;
    d += ` C ${p1.x} ${midY}, ${p2.x} ${midY}, ${p2.x} ${p2.y}`;
  }

  svg.innerHTML = `
    <defs>
      <linearGradient id="pathGlow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="rgba(223, 240, 255, 0.45)" />
        <stop offset="50%" stop-color="rgba(245, 208, 122, 0.85)" />
        <stop offset="100%" stop-color="rgba(223, 240, 255, 0.55)" />
      </linearGradient>
    </defs>
    <path d="${d}" fill="none" stroke="rgba(245, 208, 122, 0.16)" stroke-width="14" stroke-linecap="round" />
    <path d="${d}" fill="none" stroke="url(#pathGlow)" stroke-width="4" stroke-dasharray="10 10" stroke-linecap="round" />
  `;
}

/* =========================================================
   MODALES, FALLBACK IMAGES & CARROUSELS
   ========================================================= */
function stopActiveModalTimers() {
  if (stopFireworksFn) {
    stopFireworksFn();
    stopFireworksFn = null;
  }
  if (stopSparkleTimerFn) {
    stopSparkleTimerFn();
    stopSparkleTimerFn = null;
  }
}

function openStepModal(stepId) {
  const index = ROADMAP_STEPS.findIndex((s) => s.id === stepId);
  if (index === -1) return;
  currentStepIndex = index;
  const step = ROADMAP_STEPS[index];

  stopActiveModalTimers();

  const state = loadState();
  if (!state.visited.includes(stepId)) {
    state.visited.push(stepId);
    saveState(state);
    renderRoadmap();
  }

  document.getElementById("modal-day-tag").textContent = step.dayTag;
  document.getElementById("modal-title").textContent = `${step.icon} ${step.title}`;
  document.getElementById("modal-step-counter").textContent = `${index + 1} / ${ROADMAP_STEPS.length}`;
  document.getElementById("modal-prev-btn").disabled = index === 0;
  document.getElementById("modal-next-btn").disabled = index === ROADMAP_STEPS.length - 1;

  const modalBody = document.getElementById("modal-body");
  modalBody.innerHTML = getStepContent(stepId);
  modalBody.scrollTop = 0;

  document.getElementById("step-modal").classList.remove("hidden");
  document.body.classList.add("modal-open");

  bindImageFallbacks(modalBody);
  bindCarousels(modalBody);
  bindModalInteractions(modalBody, stepId);

  const fwCanvas = document.getElementById("fireworks-canvas");
  if (step.isMidnight) {
    fwCanvas.classList.remove("hidden");
    stopFireworksFn = startFireworks(fwCanvas);
  } else {
    fwCanvas.classList.add("hidden");
  }


}

function closeStepModal() {
  stopActiveModalTimers();
  document.getElementById("step-modal").classList.add("hidden");
  document.getElementById("fireworks-canvas").classList.add("hidden");
  if (document.getElementById("info-modal").classList.contains("hidden")) {
    document.body.classList.remove("modal-open");
  }
}

function bindImageFallbacks(container) {
  container.querySelectorAll("img[data-fallback-icon]").forEach((img) => {
    const applyFallback = () => {
      const box = img.parentElement;
      if (!box) return;
      box.dataset.lbFailed = "1";
      box.style.cursor = "default";
      const zoomPill = box.querySelector(".place-zoom-pill");
      if (zoomPill) zoomPill.remove();

      const fallback = document.createElement("div");
      fallback.className = "photo-fallback";
      fallback.innerHTML = `
        <span class="photo-fallback-icon">${escapeHtml(img.dataset.fallbackIcon || "✨")}</span>
        <span class="photo-fallback-text">${escapeHtml(img.dataset.fallbackLabel || "")}</span>
      `;
      img.replaceWith(fallback);
    };

    img.addEventListener("error", applyFallback, { once: true });
    if (img.complete && img.naturalWidth === 0) applyFallback();
  });
}

function bindCarousels(container) {
  container.querySelectorAll("[data-carousel-group]").forEach((section) => {
    const track = section.querySelector(".carousel-track");
    const cards = Array.from(track.querySelectorAll("[data-carousel-card]"));
    const dots = Array.from(section.querySelectorAll(".carousel-dot"));
    if (cards.length < 2) return;

    const getClosestIndex = () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(center - cardCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });
      return bestIdx;
    };

    const scrollToIndex = (i) => {
      const idx = Math.max(0, Math.min(cards.length - 1, i));
      const card = cards[idx];
      const left = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
      track.scrollTo({ left, behavior: "smooth" });
    };

    let rafId = null;
    track.addEventListener("scroll", () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const active = getClosestIndex();
        dots.forEach((d, i) => d.classList.toggle("active", i === active));
      });
    }, { passive: true });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => scrollToIndex(Number(dot.dataset.dotIndex)));
    });

    section.querySelectorAll("[data-carousel-dir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        scrollToIndex(getClosestIndex() + Number(btn.dataset.carouselDir));
      });
    });
  });
}

function bindModalInteractions(container, stepId) {
  // Boutons copier
  container.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.dataset.copy, btn.dataset.copyLabel || "Texte"));
  });

  // Lightbox groupée
  container.querySelectorAll("[data-lb-group]").forEach((el) => {
    el.addEventListener("click", () => {
      if (el.dataset.lbFailed === "1") return;
      const groupName = el.dataset.lbGroup;
      const clickedSrc = el.dataset.lbSrc;
      const groupItems = Array.from(container.querySelectorAll(`[data-lb-group="${groupName}"]`))
        .filter((node) => node.dataset.lbFailed !== "1")
        .map((node) => ({ src: node.dataset.lbSrc, caption: node.dataset.lbCaption || "" }));

      const startIdx = Math.max(0, groupItems.findIndex((i) => i.src === clickedSrc));
      if (groupItems.length) openLightbox(groupItems, startIdx);
    });
  });

  // Onglets repas
  container.querySelectorAll("[data-food-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      container.querySelectorAll("[data-food-tab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("food-tab-content").innerHTML = getFoodTabHtml(btn.dataset.foodTab);
    });
  });

  // Relancer feux d'artifice
  const relaunchBtn = container.querySelector("#relaunch-fireworks-btn");
  if (relaunchBtn) {
    relaunchBtn.addEventListener("click", () => {
      const fwCanvas = document.getElementById("fireworks-canvas");
      if (stopFireworksFn) stopFireworksFn();
      stopFireworksFn = startFireworks(fwCanvas);
      showToast("🎆 Bonne année 2027 !");
    });
  }

  // Tirage au sort directement dans le carrousel
  container.querySelectorAll("[data-random-group]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.dataset.randomGroup;
      const section = container.querySelector(`[data-carousel-group="${group}"]`);
      if (!section) return;
      const track = section.querySelector(".carousel-track");
      const cards = Array.from(track.querySelectorAll(".place-card"));
      if (!cards.length) return;

      cards.forEach((c) => c.classList.remove("picked"));
      const pickedIdx = Math.floor(Math.random() * cards.length);
      const pickedCard = cards[pickedIdx];
      const left = pickedCard.offsetLeft - (track.clientWidth - pickedCard.offsetWidth) / 2;
      track.scrollTo({ left, behavior: "smooth" });
      pickedCard.classList.add("picked");

      const title = pickedCard.querySelector(".place-title")?.textContent || "Idée";
      showToast(`🎲 Le hasard propose : ${title}`);
    });
  });

  // Notation finale & partage SMS / WhatsApp corrigé
  if (stepId === "louviers-avis") {
    const stars = container.querySelectorAll("[data-star]");
    const feedbackEl = container.querySelector("#rating-feedback");
    const textarea = container.querySelector("#review-textarea");

    stars.forEach((starBtn) => {
      starBtn.addEventListener("click", () => {
        const value = Number(starBtn.dataset.star);
        const state = loadState();
        state.rating = value;
        saveState(state);
        stars.forEach((s) => s.classList.toggle("active", Number(s.dataset.star) <= value));
        feedbackEl.textContent = getRatingMessage(value);
      });
    });

    textarea.addEventListener("input", () => {
      const state = loadState();
      state.comment = textarea.value;
      saveState(state);
    });

    const buildShareMessage = () => {
      const state = loadState();
      const rating = state.rating || 5;
      const starsStr = "⭐".repeat(rating);
      const comment = (state.comment || "").trim() || "Super week-end du Nouvel An à Paris !";
      return `Verdict de nos vacances Nouvel An 2027 à Paris : ${starsStr} (${rating}/5)\n\n« ${comment} »`;
    };

    container.querySelector("#send-sms-btn").addEventListener("click", () => {
      const msg = encodeURIComponent(buildShareMessage());
      let phone = CONFIG.phoneNumber ? CONFIG.phoneNumber.replace(/[^\d+]/g, "") : "";
      if (phone && !phone.startsWith("+") && phone.startsWith("33")) {
        phone = `+${phone}`;
      }
      const sep = /iPhone|iPad|iPod/i.test(navigator.userAgent) ? "&body=" : "?body=";
      window.location.href = `sms:${phone}${sep}${msg}`;
    });

    container.querySelector("#send-wa-btn").addEventListener("click", () => {
      const msg = encodeURIComponent(buildShareMessage());
      const phone = CONFIG.phoneNumber ? CONFIG.phoneNumber.replace(/\D/g, "") : "";
      window.open(`https://wa.me/${phone}?text=${msg}`, "_blank", "noopener");
    });

    container.querySelector("#open-souvenir-btn").addEventListener("click", () => {
      const state = loadState();
      const rating = state.rating || 5;
      document.getElementById("souvenir-stars").textContent = "★".repeat(rating) + "☆".repeat(5 - rating);
      document.getElementById("souvenir-comment").textContent =
        (state.comment || "").trim() || "Des lumières, des rires et une belle façon de commencer 2027 ensemble.";
      document.getElementById("souvenir-modal").classList.remove("hidden");
    });
  }
}

/* =========================================================
   TIROIR INFOS PRATIQUES & RETOUR RAPIDE
   ========================================================= */
function openInfoModal() {
  const { address, practical } = CONFIG.logement;
  const body = document.getElementById("info-modal-body");

  const items = [
    { label: "Arrivée", val: practical.checkIn || "À compléter dans CONFIG" },
    { label: "Départ", val: practical.checkOut || "À compléter dans CONFIG" }
  ];

  body.innerHTML = `
    <div class="info-card highlight-gold">
      <h4>📍 Adresse du studio</h4>
      <p><strong>${escapeHtml(address)}</strong></p>
      <div class="btn-row">
        <a class="btn btn-gold" href="${mapsDirUrl(address, "transit")}" target="_blank" rel="noopener">🚇 Rentrer en transports</a>
        <a class="btn btn-glass" href="${mapsDirUrl(address, "driving")}" target="_blank" rel="noopener">🚗 En voiture</a>
        <button class="btn btn-glass" type="button" data-copy="${escapeHtml(address)}" data-copy-label="Adresse">📋 Copier</button>
      </div>
    </div>

    <div class="info-card">
      <h4>🔑 Mémo pratique du logement</h4>
      <p>Remise des clés en main propre avec l'hôte.</p>
      <div class="practical-grid">
        ${items
          .map(
            (i) => `
            <div class="practical-item">
              <div class="practical-label">${escapeHtml(i.label)}</div>
              <div class="practical-value">${escapeHtml(i.val)}</div>
            </div>`
          )
          .join("")}
      </div>
    </div>

    <div class="info-card">
      <h4>🎟️ Rappel réveillon</h4>
      <p>En Île-de-France, les transports sont généralement gratuits du <strong>31 déc. à 17h au 1er janv. à 12h</strong> (hors exceptions habituelles). La <strong>Ligne 14</strong> roule toute la nuit du 31.</p>
    </div>
  `;

  body.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.dataset.copy, btn.dataset.copyLabel || "Texte"));
  });

  document.getElementById("info-modal").classList.remove("hidden");
  document.body.classList.add("modal-open");
}
function closeInfoModal() {
  document.getElementById("info-modal").classList.add("hidden");
  if (document.getElementById("step-modal").classList.contains("hidden")) {
    document.body.classList.remove("modal-open");
  }
}

/* =========================================================
   LIGHTBOX PLEIN ÉCRAN AVEC FLÈCHES & SWIPE
   ========================================================= */
function renderLightboxFrame() {
  const item = lightboxState.group[lightboxState.index];
  if (!item) return;

  document.getElementById("lightbox-img").src = item.src;
  document.getElementById("lightbox-img").alt = item.caption;
  document.getElementById("lightbox-caption").textContent = item.caption;

  const multi = lightboxState.group.length > 1;
  document.getElementById("lightbox-prev").classList.toggle("hidden", !multi);
  document.getElementById("lightbox-next").classList.toggle("hidden", !multi);
  const counter = document.getElementById("lightbox-counter");
  counter.classList.toggle("hidden", !multi);
  counter.textContent = `${lightboxState.index + 1} / ${lightboxState.group.length}`;
}

function openLightbox(items, startIndex = 0) {
  lightboxState.group = items;
  lightboxState.index = startIndex;
  renderLightboxFrame();
  document.getElementById("lightbox").classList.remove("hidden");
}

function stepLightbox(delta) {
  if (lightboxState.group.length < 2) return;
  const n = lightboxState.group.length;
  lightboxState.index = (lightboxState.index + delta + n) % n;
  renderLightboxFrame();
}

function closeLightbox() {
  document.getElementById("lightbox").classList.add("hidden");
}

/* =========================================================
   ANIMATION NEIGE & FEUX D'ARTIFICE
   ========================================================= */
function initSnowfall() {
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakes = Array.from({ length: Math.min(72, Math.floor(width / 10)) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.3 + 0.8,
    vy: Math.random() * 0.72 + 0.32,
    vx: (Math.random() - 0.5) * 0.35,
    alpha: Math.random() * 0.55 + 0.22
  }));

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(235, 244, 255, ${f.alpha})`;
      ctx.fill();
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.y * 0.012) * 0.24;
      if (f.y > height + 5) { f.y = -5; f.x = Math.random() * width; }
      if (f.x > width + 5) f.x = -5;
      if (f.x < -5) f.x = width + 5;
    }
    requestAnimationFrame(draw);
  }
  draw();
}

function startFireworks(canvas) {
  const ctx = canvas.getContext("2d");
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;

  const colors = ["#ffdf8e", "#ff7eb6", "#7dd3fc", "#fef08a", "#c4b5fd"];
  const particles = [];
  let running = true;
  let rafId = null;

  function spawnBurst() {
    const cx = canvas.width * (0.2 + Math.random() * 0.6);
    const cy = canvas.height * (0.14 + Math.random() * 0.32);
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 34; i++) {
      const angle = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.15;
      const speed = Math.random() * 3.1 + 1.2;
      particles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.012,
        color
      });
    }
  }

  spawnBurst();
  const burstTimer = setInterval(() => { if (running) spawnBurst(); }, 1100);

  function animate() {
    if (!running) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.035;
      p.alpha -= p.decay;
      if (p.alpha <= 0) { particles.splice(i, 1); continue; }
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(animate);
  }
  animate();

  return () => {
    running = false;
    clearInterval(burstTimer);
    if (rafId) cancelAnimationFrame(rafId);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}

/* =========================================================
   INITIALISATION GÉNÉRALE
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initSnowfall();
  initCountdownLock();

  const carImg = document.getElementById("intro-car-img");
  const carFallback = document.getElementById("intro-car-fallback");
  carImg.addEventListener("error", () => {
    carImg.classList.add("hidden");
    carFallback.classList.remove("hidden");
  });

  const introScreen = document.getElementById("intro-screen");
  const roadmapView = document.getElementById("roadmap-view");
  const startCarBtn = document.getElementById("start-car-btn");
  const replayBtn = document.getElementById("replay-intro-btn");

  startCarBtn.addEventListener("click", () => {
    if (lockState.locked) {
      startCarBtn.classList.remove("shake");
      void startCarBtn.offsetWidth;
      startCarBtn.classList.add("shake");
      showToast("🔒 Cette fois non ! Tu attends !!");
      return;
    }
    if (startCarBtn.classList.contains("driving")) return;
    startCarBtn.classList.add("driving");

    setTimeout(() => {
      introScreen.classList.add("leaving");
      setTimeout(() => {
        introScreen.classList.add("hidden");
        roadmapView.classList.remove("hidden");
        replayBtn.classList.remove("hidden");
        renderRoadmap();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 420);
    }, 750);
  });

  replayBtn.addEventListener("click", () => {
    roadmapView.classList.add("hidden");
    replayBtn.classList.add("hidden");
    introScreen.classList.remove("hidden", "leaving");
    startCarBtn.classList.remove("driving");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Infos pratiques
  document.getElementById("info-btn").addEventListener("click", openInfoModal);
  document.getElementById("info-close-btn").addEventListener("click", closeInfoModal);
  document.getElementById("info-backdrop").addEventListener("click", closeInfoModal);

  // Audio optionnel
  const audio = document.getElementById("bg-audio");
  const audioBtn = document.getElementById("audio-toggle-btn");
  const audioIcon = document.getElementById("audio-icon");
  audio.src = CONFIG.audioSrc;
  audio.volume = 0.35;

  audioBtn.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        audioIcon.textContent = "🔊";
        showToast("🎵 Musique d'ambiance activée");
      } catch {
        showToast("Ajoute assets/audio/ambiance.mp3 pour la musique");
      }
    } else {
      audio.pause();
      audioIcon.textContent = "🔇";
    }
  });

  // Navigation Précédent / Suivant entre étapes
  document.getElementById("modal-prev-btn").addEventListener("click", () => {
    if (currentStepIndex > 0) openStepModal(ROADMAP_STEPS[currentStepIndex - 1].id);
  });
  document.getElementById("modal-next-btn").addEventListener("click", () => {
    if (currentStepIndex < ROADMAP_STEPS.length - 1) openStepModal(ROADMAP_STEPS[currentStepIndex + 1].id);
  });

  document.getElementById("modal-close-btn").addEventListener("click", closeStepModal);
  document.getElementById("modal-backdrop").addEventListener("click", closeStepModal);

  // Lightbox : boutons, clavier & swipe tactile
  const lb = document.getElementById("lightbox");
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
  lb.addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });

  let touchStartX = 0;
  lb.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) stepLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });

  // Carte souvenir
  const closeSouvenir = () => document.getElementById("souvenir-modal").classList.add("hidden");
  document.getElementById("souvenir-close-btn").addEventListener("click", closeSouvenir);
  document.getElementById("souvenir-backdrop").addEventListener("click", closeSouvenir);

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("hidden")) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "Escape") closeLightbox();
      return;
    }
    if (e.key === "Escape") {
      closeSouvenir();
      closeInfoModal();
      closeStepModal();
    }
  });

  window.addEventListener("resize", () => {
    if (!roadmapView.classList.contains("hidden")) drawRoadmapPath();
  });
});
