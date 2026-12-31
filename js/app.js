/* =========================================================
   GALERIE DAVID-ROMAIN LEVASSEUR
   APP.JS — VERSION PROPRE
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
// =====================================================
// CATALOGUE DES ŒUVRES
// =====================================================

let catalogueOeuvres = {};

async function chargerCatalogue() {
    try {
        const response = await fetch("data/oeuvres.json");
        console.log("Catalogue chargé :", catalogueOeuvres);

        if (!response.ok) {
            throw new Error("Impossible de charger oeuvres.json");
        }

        catalogueOeuvres = await response.json();

        // Récupère l'œuvre demandée dans l'adresse du site
const params = new URLSearchParams(window.location.search);
oeuvreDemandee = params.get("oeuvre") || "";

        console.log("Catalogue chargé :", catalogueOeuvres);

    } catch (e) {
        console.error(e);
    }
}
  /* ---------------------------------------------------------
     ÉLÉMENTS
     --------------------------------------------------------- */

  const scenes = {
  facade: document.getElementById("scene-facade"),
  welcome: document.getElementById("scene-welcome"),
  vestibule: document.getElementById("scene-vestibule"),
  universe: document.getElementById("scene-universe"),
  artwork: document.getElementById("scene-artwork"),
  "toutes-oeuvres": document.getElementById("page-toutes-oeuvres"),
  artiste: document.getElementById("page-artiste"),
  demarche: document.getElementById("page-demarche"),
 atelier: document.getElementById("page-atelier"),
expositions: document.getElementById("page-expositions"),
presse: document.getElementById("page-presse"),
contact: document.getElementById("page-contact")
};

  const fadeLayer = document.getElementById("fade-layer");

  const facadeImage = document.getElementById("facade-image");
  const vestibuleImage = document.getElementById("vestibule-image");
  const universeImage = document.getElementById("universe-image");
  const siteLogo = document.getElementById("site-logo");

  const enterButton = document.getElementById("enter-button");
  const thresholdButton = document.getElementById("threshold-button");
  const backToFacade = document.getElementById("back-to-facade");
  const backToVestibule = document.getElementById("back-to-vestibule");

  const universeTitle = document.getElementById("universe-title");
  const universeSubtitle = document.getElementById("universe-subtitle");
  const universeButtons = document.querySelectorAll("[data-universe]");
  const backToUniverse = document.getElementById("back-to-universe");
 
const navAccueil = document.querySelector('[data-page="accueil"]');
const navOeuvres = document.querySelector('[data-page="galerie"]')
const navToutesOeuvres = document.querySelector('[data-page="toutes-oeuvres"]');
const navArtiste = document.querySelector('[data-page="artiste"]');
const navDemarche = document.querySelector('[data-page="demarche"]');
const navAtelier = document.querySelector('[data-page="atelier"]');
const navExpositions = document.querySelector('[data-page="expositions"]');
const navPresse = document.querySelector('[data-page="presse"]');
const navContact = document.querySelector('[data-page="contact"]');
const pageBackButtons = document.querySelectorAll(".page-back-button");
const pageToutesOeuvres = document.getElementById("page-toutes-oeuvres");
const allArtworksGrid = document.getElementById("all-artworks-grid");
const allArtworksFilters = document.getElementById("all-artworks-filters");
const backFromAllArtworks = document.getElementById("back-from-all-artworks");
backFromAllArtworks.addEventListener("click", async () => {
  if (busy) return;

  busy = true;

  const retour = scenePrecedente || "vestibule";

  await fadeTo(retour);

  busy = false;
});
const artworkMainImage = document.getElementById("artwork-main-image");
const artworkPrevImage = document.getElementById("artwork-prev-image");
const artworkNextImage = document.getElementById("artwork-next-image");
const artworkTitle = document.getElementById("artwork-title");
const artworkUniverseName = document.getElementById("artwork-universe-name");
const artworkArtist = document.getElementById("artwork-artist");
const artworkMaterial = document.getElementById("artwork-material");
const artworkDimensions = document.getElementById("artwork-dimensions");
const artworkWeight = document.getElementById("artwork-weight");
const artworkYear = document.getElementById("artwork-year");
const artworkSoldDot = document.getElementById("artwork-sold-dot");
const artworkDescription = document.getElementById("artwork-description");
const artworkContact = document.getElementById("artwork-contact");
const contactArtworkRequest = document.getElementById("contact-artwork-request");
const artworkGallery = document.getElementById("artwork-gallery");



  let busy = false;
  let scenePrecedente = "facade";
let sceneActuelle = "facade";
let oeuvreDemandee = "";
let oeuvreActuelle = null;
let universActuel = "";
let artworkImages = [];
let artworkImageIndex = 0;


  /* ---------------------------------------------------------
     OUTIL : CHARGE UNE IMAGE SANS CONNAÎTRE SON EXTENSION
     ---------------------------------------------------------

     Windows masque souvent .jpg / .png.
     On essaie automatiquement plusieurs extensions.
  */

  const extensions = [".png", ".jpg", ".jpeg", ".webp", ".PNG", ".JPG"];

  function resolveImage(basePath) {
    return new Promise((resolve, reject) => {
      let index = 0;

      const tryNext = () => {
        if (index >= extensions.length) {
          reject(new Error("Image introuvable : " + basePath));
          return;
        }

        const path = basePath + extensions[index++];
        const test = new Image();

        test.onload = () => resolve(path);
        test.onerror = tryNext;
        test.src = path;
      };

      tryNext();
    });
  }

  async function setResolvedImage(element, basePath) {
    try {
      const path = await resolveImage(basePath);
      element.src = path;
      return path;
    } catch (error) {
      console.warn(error.message);
      return null;
    }
  }


  /* ---------------------------------------------------------
     CHEMINS EXISTANTS DANS TON PROJET
     --------------------------------------------------------- */

  const facadeFramesBase = [
    "images/accueil/facade01",
    "images/accueil/facade02",
    "images/accueil/facade03",
    "images/accueil/facade04",
    "images/accueil/facade05"
  ];

  const architecture = {
    vestibule: "images/architecture/vestibule",
    univers: "images/architecture/univers",
    entree: "images/architecture/entree"
  };

  const logoCandidates = [
    "images/logo/logo site",
    "images/logo/logo",
    "images/logo/logo2-dlr",
    "images/logo/logo-dlr"
  ];


  /* ---------------------------------------------------------
     UNIVERS
     --------------------------------------------------------- */

  const universeData = {

  fr: {
    personnages: {
      title: "Les Personnages",
      subtitle:
        "Des présences qui veillent, protègent et interrogent notre regard."
    },

    coeurs: {
      title: "Les Cœurs",
      subtitle:
        "Une exploration de ce qui relie, nourrit, blesse et fait renaître."
    },

    symboliques: {
      title: "Le Symbolique",
      subtitle:
        "Animaux, formes et présences deviennent les porteurs d’un langage intérieur."
    },

    monumentales: {
      title: "Les Monumentales",
      subtitle:
        "Des œuvres qui quittent l’échelle de l’objet pour dialoguer avec l’espace."
    },

    nature: {
      title: "La Nature symbole",
      subtitle:
        "La nature réinventée comme mémoire, mouvement et langage."
    }
  },

  en: {
    personnages: {
      title: "Characters",
      subtitle:
        "Presences that watch over, protect and challenge the way we look at the world."
    },

    coeurs: {
      title: "Hearts",
      subtitle:
        "An exploration of what connects, nourishes, wounds and brings us back to life."
    },

    symboliques: {
      title: "Symbolic Life",
      subtitle:
        "Animals, forms and presences become the bearers of an inner language."
    },

    monumentales: {
      title: "Monumental Works",
      subtitle:
        "Works that move beyond the scale of the object to engage in dialogue with space."
    },

    nature: {
      title: "Nature as Symbol",
      subtitle:
        "Nature reinvented as memory, movement and language."
    }
   },

  es: {
    personnages: {
      title: "Los Personajes",
      subtitle:
        "Presencias que velan, protegen y cuestionan nuestra manera de mirar."
    },

    coeurs: {
      title: "Los Corazones",
      subtitle:
        "Una exploración de aquello que nos une, nos nutre, nos hiere y nos hace renacer."
    },

    symboliques: {
      title: "Lo Simbólico",
      subtitle:
        "Animales, formas y presencias se convierten en portadores de un lenguaje interior."
    },

    monumentales: {
      title: "Las Monumentales",
      subtitle:
        "Obras que abandonan la escala del objeto para dialogar con el espacio."
    },

    nature: {
      title: "La Naturaleza símbolo",
      subtitle:
        "La naturaleza reinventada como memoria, movimiento y lenguaje."
    }
  },

  zh: {
    personnages: {
      title: "人物",
      subtitle:
        "守望、保护，并引导我们重新审视世界的存在。"
    },

    coeurs: {
      title: "心",
      subtitle:
        "探索那些连接、滋养、伤害我们，并使我们重获新生的力量。"
    },

    symboliques: {
      title: "象征",
      subtitle:
        "动物、形态与存在成为内在语言的载体。"
    },

    monumentales: {
      title: "大型雕塑",
      subtitle:
        "这些作品超越物件本身的尺度，与空间展开对话。"
    },

    nature: {
      title: "自然与象征",
      subtitle:
        "自然被重新诠释为记忆、运动与语言。"
    }
  },

  ja: {
    personnages: {
      title: "人物",
      subtitle:
        "見守り、守り、私たちのまなざしに問いを投げかける存在。"
    },

    coeurs: {
      title: "心",
      subtitle:
        "私たちを結び、育み、傷つけ、そして再生へと導くものを探求する。"
    },

    symboliques: {
      title: "象徴",
      subtitle:
        "動物、形、そして存在が、内なる言語を伝えるものとなる。"
    },

    monumentales: {
      title: "大型作品",
      subtitle:
        "物としてのスケールを超え、空間との対話を生み出す作品。"
    },

    nature: {
      title: "自然と象徴",
      subtitle:
        "記憶、動き、そして言語として再構築された自然。"
    }
  },

  pl: {
    personnages: {
      title: "Postacie",
      subtitle:
        "Obecności, które czuwają, chronią i skłaniają nas do refleksji nad sposobem patrzenia."
    },

    coeurs: {
      title: "Serca",
      subtitle:
        "Poszukiwanie tego, co nas łączy, karmi, rani i pozwala nam się odrodzić."
    },

    symboliques: {
      title: "Symboliczne",
      subtitle:
        "Zwierzęta, formy i obecności stają się nośnikami wewnętrznego języka."
    },

    monumentales: {
      title: "Monumentalne",
      subtitle:
        "Dzieła, które przekraczają skalę przedmiotu, aby wejść w dialog z przestrzenią."
    },

    nature: {
      title: "Natura i symbol",
      subtitle:
        "Natura odkrywana na nowo jako pamięć, ruch i język."
    }
  },

  ru: {
    personnages: {
      title: "Персонажи",
      subtitle:
        "Образы, которые наблюдают, защищают и заставляют нас по-новому взглянуть на мир."
    },

    coeurs: {
      title: "Сердца",
      subtitle:
        "Исследование того, что связывает, питает, ранит и помогает нам возрождаться."
    },

    symboliques: {
      title: "Символическое",
      subtitle:
        "Животные, формы и образы становятся носителями внутреннего языка."
    },

    monumentales: {
      title: "Монументальные работы",
      subtitle:
        "Произведения, которые выходят за пределы масштаба объекта и вступают в диалог с пространством."
    },

    nature: {
  title: "Природа и символ",
  subtitle:
    "Природа, переосмысленная как память, движение и язык."
  }
},

ar: {
  personnages: {
    title: "الشخصيات",
    subtitle:
      "حضور يراقب ويحمي ويدعونا إلى إعادة النظر في نظرتنا إلى العالم."
  },

  coeurs: {
    title: "القلوب",
    subtitle:
      "استكشاف لما يربطنا ويغذينا ويجرحنا ويمنحنا القدرة على الولادة من جديد."
  },

  symboliques: {
    title: "الرمزي",
    subtitle:
      "تتحول الحيوانات والأشكال والحضور إلى حوامل للغة داخلية."
  },

  monumentales: {
    title: "الأعمال الضخمة",
    subtitle:
      "أعمال تتجاوز مقياس الشيء لتدخل في حوار مع الفضاء."
  },

  nature: {
    title: "الطبيعة كرمز",
    subtitle:
      "الطبيعة وقد أُعيد تصورها كذاكرة وحركة ولغة."
  }
}

};


// =====================================================
// AFFICHAGE AUTOMATIQUE DES ŒUVRES DANS LES UNIVERS
// =====================================================


const hereToLoveTexts = {
  "fr": [
    "Nous sommes ici pour aimer. Des personnages à tête de cœur, un même langage artistique, une infinité d’émotions.",
    "Découvrir l’œuvre réelle en vidéo",
    "Vidéo de la sculpture réelle, sans transformation par intelligence artificielle.",
    "Les œuvres de cet univers seront bientôt présentées."
  ],
  "en": [
    "We are here to love. Heart-headed figures, one artistic language, infinite emotions.",
    "Discover the real sculpture on video",
    "Video of the real sculpture, without AI transformation.",
    "Works in this universe will be presented soon."
  ],
  "es": [
    "Estamos aquí para amar. Personajes con cabeza de corazón, un lenguaje artístico, infinitas emociones.",
    "Descubrir la obra real en vídeo",
    "Vídeo de la escultura real, sin transformación mediante IA.",
    "Las obras de este universo se presentarán próximamente."
  ],
  "it": [
    "Siamo qui per amare. Personaggi con la testa a cuore, un linguaggio artistico, infinite emozioni.",
    "Scopri l’opera reale in video",
    "Video della scultura reale, senza trasformazioni tramite IA.",
    "Le opere di questo universo saranno presentate presto."
  ],
  "de": [
    "Wir sind hier, um zu lieben. Figuren mit Herzkopf, eine künstlerische Sprache, unendliche Emotionen.",
    "Das reale Kunstwerk im Video entdecken",
    "Video der realen Skulptur, ohne KI-Veränderung.",
    "Die Werke dieser Welt werden bald präsentiert."
  ],
  "zh": [
    "我们为爱而来。心形头部的人物，同一种艺术语言，无限的情感。",
    "观看真实雕塑视频",
    "真实雕塑的视频，未经人工智能变换。",
    "本系列作品即将呈现。"
  ],
  "ja": [
    "私たちは愛するためにここにいる。ハート形の頭を持つ人物、ひとつの芸術言語、無限の感情。",
    "実際の作品を動画で見る",
    "AIによる加工をしていない実物の彫刻の動画。",
    "このシリーズの作品は近日公開予定です。"
  ],
  "pl": [
    "Jesteśmy tu, by kochać. Postacie z głowami w kształcie serca, jeden język artystyczny, nieskończone emocje.",
    "Zobacz prawdziwą rzeźbę na filmie",
    "Film przedstawiający rzeczywistą rzeźbę, bez przekształceń AI.",
    "Prace z tego cyklu zostaną wkrótce zaprezentowane."
  ],
  "ru": [
    "Мы здесь, чтобы любить. Фигуры с головами в форме сердца, единый художественный язык, бесконечные эмоции.",
    "Посмотреть видео реальной скульптуры",
    "Видео реальной скульптуры без преобразований с помощью ИИ.",
    "Работы этой серии будут представлены в ближайшее время."
  ],
  "ar": [
    "نحن هنا لنحب. شخصيات برؤوس على شكل قلوب، لغة فنية واحدة ومشاعر لا حصر لها.",
    "شاهد العمل الحقيقي بالفيديو",
    "فيديو للمنحوتة الحقيقية دون تعديل بالذكاء الاصطناعي.",
    "ستُعرض أعمال هذا العالم قريبًا."
  ]
};
for (const [lang, texts] of Object.entries(hereToLoveTexts)) {
  if (!universeData[lang]) universeData[lang] = {...universeData.fr};
  universeData[lang]["here-to-love"] = {title: "HERE TO LOVE", subtitle: texts[0]};
}
const videoSection = document.getElementById("artwork-video-section");
const videoToggle = document.getElementById("artwork-video-toggle");
const videoPanel = document.getElementById("artwork-video-panel");
const videoPlayer = document.getElementById("artwork-video");
const videoCaption = document.getElementById("artwork-video-caption");
const videoClose = document.getElementById("artwork-video-close");
const closeVideoLabels = {fr:"Fermer la vidéo", en:"Close video", es:"Cerrar vídeo", it:"Chiudi video", de:"Video schließen", pl:"Zamknij film", ru:"Закрыть видео", zh:"关闭视频", ja:"動画を閉じる", ar:"إغلاق الفيديو"};
function fermerVideo() {
  if (videoPlayer) videoPlayer.pause();
  if (videoPanel && videoPanel.open) videoPanel.close();
  if (videoToggle) videoToggle.setAttribute("aria-expanded", "false");
}
const artworkNav = document.getElementById("main-nav");
if (artworkNav && typeof ResizeObserver !== "undefined") {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--artwork-nav-height", `${artworkNav.getBoundingClientRect().height}px`);
  }).observe(artworkNav);
}
function actualiserVideo(oeuvre) {
  if (!videoPlayer || !videoSection || !videoToggle || !videoPanel) return;
  fermerVideo();
  videoPlayer.removeAttribute("src");
  videoPlayer.load();
  videoToggle.setAttribute("aria-expanded", "false");
  videoSection.hidden = true;
  const fichier = oeuvre.video;
  if (typeof fichier !== "string" || !/\.mp4$/i.test(fichier)) return;
  const texts = hereToLoveTexts[langueActuelle] || hereToLoveTexts.fr;
  videoToggle.textContent = texts[1];
  videoCaption.textContent = texts[2];
  if (videoClose) videoClose.setAttribute("aria-label", closeVideoLabels[langueActuelle] || closeVideoLabels.fr);
  videoPlayer.src = `${oeuvre.dossier}/${fichier}`;
  videoSection.hidden = false;
}
if (videoToggle && videoPlayer && videoPanel) {
  videoToggle.addEventListener("click", () => {
    if (!videoPanel.open) {
      videoPlayer.pause();
      videoPlayer.currentTime = 0;
      videoPanel.showModal();
    }
    videoToggle.setAttribute("aria-expanded", "true");
  });
  if (videoClose) videoClose.addEventListener("click", fermerVideo);
  videoPanel.addEventListener("close", () => {
    videoPlayer.pause();
    videoToggle.setAttribute("aria-expanded", "false");
  });
  videoPanel.addEventListener("click", event => {
    if (event.target !== videoPanel) return;
    const r = videoPanel.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) fermerVideo();
  });
  videoPlayer.addEventListener("error", () => { fermerVideo(); videoSection.hidden = true; });
}

const categoriesUnivers = {
  personnages: "personnages",
  coeurs: "coeurs",
  monumentales: "monumentales",
  nature: "natures-symboliques",
  symboliques: "symboliques",
  "here-to-love": "here-to-love"
};

function afficherOeuvresUnivers(univers) {

  universActuel = univers;

  const galerie = document.getElementById("artwork-grid");

  if (!galerie) {
    console.error("Zone artwork-grid introuvable");
    return;
  }

  galerie.innerHTML = "";

  const categorie = categoriesUnivers[univers];

  if (!categorie) return;

  const oeuvres = catalogueOeuvres[categorie] || [];

  console.log("Catégorie :", categorie);
  console.log("Œuvres :", oeuvres);

  if (oeuvres.length === 0) {
    galerie.innerHTML = `
      <p style="color:white; text-align:center;">
        ${(hereToLoveTexts[langueActuelle] || hereToLoveTexts.fr)[3]}
      </p>
    `;
    return;
  }
const suffixesLangues = {
  fr: "",
  en: "En",
  es: "Es",
  zh: "Zh",
  ja: "Ja",
  pl: "Pl",
  ru: "Ru",
  ar: "Ar",
  it: "It",
  de: "De"
};

const suffixe = suffixesLangues[langueActuelle] || "";
  oeuvres.forEach(oeuvre => {
    const titreTraduit =
  suffixe && oeuvre["titre" + suffixe]
    ? oeuvre["titre" + suffixe]
    : oeuvre.titre;

const matiereTraduite =
  suffixe && oeuvre["matiere" + suffixe]
    ? oeuvre["matiere" + suffixe]
    : oeuvre.matiere;

    const carte = document.createElement("div");

    carte.className = "oeuvre-card";
    carte.style.width = "260px";
    carte.style.cursor = "pointer";
    carte.style.textAlign = "center";

    const imagePath = `${oeuvre.dossier}/${oeuvre.principale}`;
  

    carte.innerHTML = `
      <img
        src="${imagePath}"
        alt="${titreTraduit}"
        style="
          width:100%;
          height:330px;
          object-fit:contain;
background:#050505;
          border-radius:4px;
        "
      >
${oeuvre.vendue === true ? `
  <div style="
    width:12px;
    height:12px;
    border-radius:50%;
    background:#c80000;
    margin:12px auto 0;
  " title="Œuvre vendue"></div>
` : `
  <div style="height:24px;"></div>
`}
      <h2 style="
        color:white;
        font-size:20px;
        margin:12px 0 5px;
      ">
     ${titreTraduit}
      </h2>

      <p style="
        color:#cccccc;
        margin:0;
        font-size:14px;
      ">
        ${matiereTraduite} — ${oeuvre.annee}
      </p>
    `;

    carte.addEventListener("click", async () => {

  if (busy) return;

  afficherFicheOeuvre(oeuvre);

  busy = true;
  await fadeTo("artwork");
  busy = false;

});
    galerie.appendChild(carte);
  });
}
function afficherToutesLesOeuvres() {

  if (!allArtworksGrid) return;

  allArtworksGrid.innerHTML = "";
const t = traductions[langueActuelle];
 allArtworksFilters.innerHTML = `
  <button type="button" data-filter="all" class="is-active">${t.allArtworksFilterAll}</button>
  <button type="button" data-filter="personnages">${t.personnages}</button>
  <button type="button" data-filter="coeurs">${t.coeurs}</button>
  <button type="button" data-filter="symboliques">${t.symboliques}</button>
  <button type="button" data-filter="monumentales">${t.monumentales}</button>
  <button type="button" data-filter="natures-symboliques">${t.nature}</button>
  ${(catalogueOeuvres["here-to-love"] || []).length ? '<button type="button" data-filter="here-to-love">HERE TO LOVE</button>' : ""}
`;

  const toutesLesOeuvres = [];

  Object.values(categoriesUnivers).forEach(categorie => {
    const oeuvres = catalogueOeuvres[categorie] || [];

    oeuvres.forEach(oeuvre => {
     oeuvre.categorieGalerie = categorie;
toutesLesOeuvres.push(oeuvre);
    });
  });

  console.log("Toutes les œuvres :", toutesLesOeuvres);
  /* =====================================================
   COLLECTION — DIAPORAMA
   ===================================================== */

const collectionViewer = document.getElementById("collection-viewer");
const collectionImage = document.getElementById("collection-image");
const collectionTitle = document.getElementById("collection-title");
const collectionMaterial = document.getElementById("collection-material");
const collectionDimensions = document.getElementById("collection-dimensions");
const collectionCounter = document.getElementById("collection-counter");
const collectionPrev = document.getElementById("collection-prev");
const collectionNext = document.getElementById("collection-next");
const collectionOpenArtwork = document.getElementById("collection-open-artwork");
const collectionThumbnails = document.getElementById("collection-thumbnails");

if (!collectionViewer || toutesLesOeuvres.length === 0) return;

/* On masque définitivement l'ancienne grille */
allArtworksGrid.style.display = "none";

/* On affiche le nouveau diaporama */
collectionViewer.hidden = false;

let collectionFiltre = "all";
let collectionIndex = 0;
let collectionOeuvres = [...toutesLesOeuvres];

const suffixesLangues = {
  fr: "",
  en: "En",
  es: "Es",
  zh: "Zh",
  ja: "Ja",
  pl: "Pl",
  ru: "Ru",
  ar: "Ar",
  it: "It",
  de: "De"
};

function afficherOeuvreCollection() {

  const t = traductions[langueActuelle];

  if (collectionOeuvres.length === 0) return;

  if (collectionIndex >= collectionOeuvres.length) {
    collectionIndex = 0;
  }

  const oeuvre = collectionOeuvres[collectionIndex];

  const suffixe = suffixesLangues[langueActuelle] || "";

  const titreTraduit =
    suffixe && oeuvre["titre" + suffixe]
      ? oeuvre["titre" + suffixe]
      : oeuvre.titre;

  const matiereTraduite =
    suffixe && oeuvre["matiere" + suffixe]
      ? oeuvre["matiere" + suffixe]
      : oeuvre.matiere;

  collectionImage.src =
    `${oeuvre.dossier}/${oeuvre.principale}`;

  collectionImage.alt = titreTraduit;

 collectionTitle.innerHTML = `
  ${titreTraduit}
  ${oeuvre.vendue === true ? `
    <span style="
      display:inline-block;
      width:12px;
      height:12px;
      border-radius:50%;
      background:#c80000;
      margin-left:10px;
      vertical-align:middle;
    " title="Œuvre vendue"></span>
  ` : ""}
`;

collectionMaterial.innerHTML = `
  <span class="collection-artist-name">David-Romain Levasseur</span>
  <span class="collection-material-name">${matiereTraduite}</span>
`;

 if (oeuvre.diametre) {

  collectionDimensions.innerHTML = `
    <div class="collection-spec">
      <span>${t.hauteurLabel}</span>
      <strong>${oeuvre.hauteur} cm</strong>
    </div>

    <div class="collection-spec">
      <span>${t.diametreLabel}</span>
      <strong>${oeuvre.diametre} cm</strong>
    </div>

    <div class="collection-spec">
      <span>${t.poidsLabel}</span>
      <strong>${oeuvre.poids} kg</strong>
    </div>

    <div class="collection-spec">
      <span>${t.anneeLabel}</span>
      <strong>${oeuvre.annee}</strong>
    </div>
  `;

} else {

  collectionDimensions.innerHTML = `
    <div class="collection-spec">
      <span>${t.hauteurLabel}</span>
      <strong>${oeuvre.hauteur} cm</strong>
    </div>

    <div class="collection-spec">
      <span>${t.largeurLabel}</span>
      <strong>${oeuvre.largeur} cm</strong>
    </div>

    <div class="collection-spec">
      <span>${t.profondeurLabel}</span>
      <strong>${oeuvre.profondeur} cm</strong>
    </div>

    <div class="collection-spec">
      <span>${t.poidsLabel}</span>
      <strong>${oeuvre.poids} kg</strong>
    </div>

    <div class="collection-spec">
      <span>${t.anneeLabel}</span>
      <strong>${oeuvre.annee}</strong>
    </div>
  `;

}

  collectionCounter.textContent =
    `${collectionIndex + 1} / ${collectionOeuvres.length}`;


  /* MINIATURES */

  collectionThumbnails.innerHTML = "";

  collectionOeuvres.forEach((item, index) => {

    const miniature = document.createElement("img");

    miniature.src =
      `${item.dossier}/${item.principale}`;

    const titreMiniature =
  suffixe && item["titre" + suffixe]
    ? item["titre" + suffixe]
    : item.titre;

miniature.alt = titreMiniature;

    if (index === collectionIndex) {
      miniature.classList.add("is-active");
    }

    miniature.addEventListener("click", () => {
      collectionIndex = index;
      afficherOeuvreCollection();
    });

    collectionThumbnails.appendChild(miniature);

  });
collectionOpenArtwork.textContent =
  t.voirFicheComplete;

  /* OUVERTURE DE LA FICHE */

  collectionOpenArtwork.onclick = async () => {

    if (busy) return;
backToUniverse.textContent =
  "← " + traductions[langueActuelle].retourCollection;
    afficherFicheOeuvre(oeuvre);

    busy = true;
    await fadeTo("artwork");
    busy = false;

  };
}


/* FLÈCHE GAUCHE */

collectionPrev.onclick = () => {

  collectionIndex =
    (collectionIndex - 1 + collectionOeuvres.length)
    % collectionOeuvres.length;

  afficherOeuvreCollection();

};


/* FLÈCHE DROITE */

collectionNext.onclick = () => {

  collectionIndex =
    (collectionIndex + 1)
    % collectionOeuvres.length;

  afficherOeuvreCollection();

};


/* FILTRES */

allArtworksFilters.querySelectorAll("button").forEach(button => {

  button.addEventListener("click", () => {

    collectionFiltre = button.dataset.filter;

    allArtworksFilters
      .querySelectorAll("button")
      .forEach(btn => btn.classList.remove("is-active"));

    button.classList.add("is-active");


    if (collectionFiltre === "all") {

      collectionOeuvres = [...toutesLesOeuvres];

    } else {

      collectionOeuvres =
        toutesLesOeuvres.filter(
          oeuvre =>
            oeuvre.categorieGalerie === collectionFiltre
        );


    }

    collectionIndex = 0;

    afficherOeuvreCollection();

  });

});


/* PREMIÈRE ŒUVRE */

afficherOeuvreCollection();
}
function afficherFicheOeuvre(oeuvre) {
  oeuvreDemandee = oeuvre.titre;
  oeuvreActuelle = oeuvre;
  const categorie = Object.keys(categoriesUnivers).find(key => (catalogueOeuvres[categoriesUnivers[key]] || []).some(item => item === oeuvre || (oeuvre.id && item.id === oeuvre.id)));
  if (categorie) universActuel = categorie;
  actualiserVideo(oeuvre);

  artworkMainImage.src = `${oeuvre.dossier}/${oeuvre.principale}`;
  artworkMainImage.alt = oeuvre.titre;
  artworkImages = [
  `${oeuvre.dossier}/${oeuvre.principale}`,
  ...oeuvre.galerie.map(image => `${oeuvre.dossier}/${image}`)
];

artworkImageIndex = 0;

 const suffixesLangues = {
  fr: "",
  en: "En",
  es: "Es",
  zh: "Zh",
  ja: "Ja",
  pl: "Pl",
  ru: "Ru",
  ar: "Ar",
  it: "It",
  de: "De"
};

const suffixe = suffixesLangues[langueActuelle] || "";

const titreTraduit =
  suffixe && oeuvre["titre" + suffixe]
    ? oeuvre["titre" + suffixe]
    : oeuvre.titre;

const matiereTraduite =
  suffixe && oeuvre["matiere" + suffixe]
    ? oeuvre["matiere" + suffixe]
    : oeuvre.matiere;

artworkTitle.textContent = titreTraduit;
artworkArtist.textContent = oeuvre.artiste;
artworkMaterial.textContent = matiereTraduite;

  const t = traductions[langueActuelle];

  const dataUnivers =
  (universeData[langueActuelle] || universeData.fr)[universActuel];

artworkUniverseName.textContent =
  universActuel === "here-to-love" ? "HERE TO LOVE" : (dataUnivers ? dataUnivers.title : "");

if (oeuvre.diametre) {
  artworkDimensions.textContent =
    `${t.hauteurLabel} ${oeuvre.hauteur} × ${t.diametreLabel} ${oeuvre.diametre} cm`;
} else {
  artworkDimensions.textContent =
    `${t.hauteurLabel} ${oeuvre.hauteur} × ${t.largeurLabel} ${oeuvre.largeur} × ${t.profondeurLabel} ${oeuvre.profondeur} cm`;
}

artworkWeight.textContent =
  `${t.poidsLabel} : ${oeuvre.poids} kg`;

artworkYear.textContent =
  `${t.anneeLabel} : ${oeuvre.annee}`;
  
  if (artworkSoldDot) {
  artworkSoldDot.style.display = oeuvre.vendue === true ? "block" : "none";
}

  const descriptionTraduite =
  suffixe && oeuvre["description" + suffixe]
    ? oeuvre["description" + suffixe]
    : oeuvre.description;

artworkDescription.textContent = descriptionTraduite;

  artworkGallery.innerHTML = "";

  oeuvre.galerie.forEach(image => {

    const miniature = document.createElement("img");

    miniature.src = `${oeuvre.dossier}/${image}`;
    miniature.alt = oeuvre.titre;

    miniature.addEventListener("click", () => {
      artworkMainImage.src = miniature.src;
    });

    artworkGallery.appendChild(miniature);
  });
  artworkPrevImage.onclick = () => {
  artworkImageIndex =
    (artworkImageIndex - 1 + artworkImages.length) % artworkImages.length;

  artworkMainImage.src = artworkImages[artworkImageIndex];
};

artworkNextImage.onclick = () => {
  artworkImageIndex =
    (artworkImageIndex + 1) % artworkImages.length;

  artworkMainImage.src = artworkImages[artworkImageIndex];
};


 
}
  /* ---------------------------------------------------------
     OUTILS D'ANIMATION
     --------------------------------------------------------- */

  function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async function fadeTo(sceneName) {
    if (sceneName !== "artwork") fermerVideo();
    if (sceneName !== sceneActuelle) {
  scenePrecedente = sceneActuelle;
  sceneActuelle = sceneName;
}
    fadeLayer.classList.add("is-visible");
    await wait(540);

    Object.values(scenes).forEach(scene => {
      scene.classList.remove("is-active");
    });

    scenes[sceneName].classList.add("is-active");

   // Force le rendu avant d'enlever le noir.
void scenes[sceneName].offsetWidth;

// Si on revient à la Collection,
// on la replace en haut pendant que l'écran est encore noir.
if (sceneName === "artwork") {
  const page = scenes[sceneName].querySelector(".artwork-page");
  if (page) page.scrollTop = 0;
}
if (sceneName === "toutes-oeuvres") {
  scenes[sceneName].scrollTop = 0;
  scenes[sceneName].scrollLeft = 0;

  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  window.scrollTo(0, 0);
}

fadeLayer.classList.remove("is-visible");
await wait(540);
  }


  /* ---------------------------------------------------------
     PRÉCHARGEMENT
     --------------------------------------------------------- */

  let resolvedFacadeFrames = [];

  async function preloadFacadeFrames() {
    const results = [];

    for (const basePath of facadeFramesBase) {
      try {
        const path = await resolveImage(basePath);
        results.push(path);

        // Préchargement réel dans le cache navigateur.
        const image = new Image();
        image.src = path;

      } catch (error) {
        console.warn(error.message);
      }
    }

    resolvedFacadeFrames = results;

    if (resolvedFacadeFrames.length > 0) {
      facadeImage.src = resolvedFacadeFrames[0];
    }
  }

  async function loadLogo() {
    for (const candidate of logoCandidates) {
      try {
        const path = await resolveImage(candidate);
        console.log("Logo :", path);
        siteLogo.src = path;
        siteLogo.style.display = "block";
        return;
      } catch (_) {
        // On essaie le suivant.
      }
    }

    // Si aucun logo n'est trouvé, on le masque.
    siteLogo.style.display = "none";
  }

  async function initialiseImages() {
    await Promise.all([
      preloadFacadeFrames(),
      setResolvedImage(vestibuleImage, architecture.vestibule),
      setResolvedImage(universeImage, architecture.univers),
      loadLogo()
    ]);
  }


  /* ---------------------------------------------------------
     OUVERTURE DE LA FAÇADE
     --------------------------------------------------------- */

  async function playFacadeOpening() {
    if (busy) return;

    busy = true;
    enterButton.disabled = true;

    if (resolvedFacadeFrames.length === 0) {
      await preloadFacadeFrames();
    }

    /*
      On part de l'image 2 car la première est déjà affichée.
      Valeur 330 ms = ouverture assez fluide sans être trop rapide.
    */
    for (let i = 1; i < resolvedFacadeFrames.length; i++) {
      facadeImage.src = resolvedFacadeFrames[i];
      await wait(70);
    }

    await wait(0);
   await fadeTo("vestibule");

    enterButton.disabled = false;
    busy = false;
  }


  /* ---------------------------------------------------------
     NAVIGATION
     --------------------------------------------------------- */

  enterButton.addEventListener("click", playFacadeOpening);

  thresholdButton.addEventListener("click", async () => {
    if (busy) return;

    busy = true;
    await fadeTo("vestibule");
    busy = false;
  });

  backToFacade.addEventListener("click", async () => {
    if (busy) return;

    busy = true;

    if (resolvedFacadeFrames.length > 0) {
      console.log("Façade :", resolvedFacadeFrames[0]);
      facadeImage.src = resolvedFacadeFrames[0];
    }

    await fadeTo("facade");
    busy = false;
  });

  universeButtons.forEach(button => {
  button.addEventListener("click", async () => {
    if (busy) return;

    const key = button.dataset.universe;
   const data = (universeData[langueActuelle] || universeData.fr)[key];

    if (!data) return;

    universeTitle.textContent = data.title;
    universeSubtitle.textContent = data.subtitle;

    // Affiche automatiquement les œuvres
    console.log("Univers :", key);
    afficherOeuvresUnivers(key);

    busy = true;
    await fadeTo("universe");
    busy = false;
  });
});
backToUniverse.addEventListener("click", async () => {
  if (busy) return;

  busy = true;

  const retour =
    scenePrecedente === "toutes-oeuvres"
      ? "toutes-oeuvres"
      : "universe";

  if (retour === "toutes-oeuvres") {
  const pageCollection = document.getElementById("page-toutes-oeuvres");

  if (pageCollection) {
    pageCollection.scrollTop = 0;
    pageCollection.scrollLeft = 0;

    requestAnimationFrame(() => {
      pageCollection.scrollTop = 0;
    });
  }
}

  await fadeTo(retour);

  busy = false;
});
  backToVestibule.addEventListener("click", async () => {
    if (busy) return;

    busy = true;
    await fadeTo("vestibule");
    busy = false;
  });

navArtiste.addEventListener("click", async (event) => {
  event.preventDefault();

  if (busy) return;

  busy = true;
  await fadeTo("artiste");
  busy = false;
});
navDemarche.addEventListener("click", async (e) => {
  e.preventDefault();

  if (busy) return;

  busy = true;
  await fadeTo("demarche");
  busy = false;
});
navAtelier.addEventListener("click", async (e) => {
  e.preventDefault();

  if (busy) return;

  busy = true;
  await fadeTo("atelier");
  busy = false;
});
navExpositions.addEventListener("click", async (e) => {
  e.preventDefault();

  if (busy) return;

  busy = true;
  await fadeTo("expositions");
  busy = false;
});
navPresse.addEventListener("click", async (e) => {
  e.preventDefault();

  if (busy) return;

  busy = true;
  await fadeTo("presse");
  busy = false;
});
artworkContact.addEventListener("click", () => {
  if (!oeuvreActuelle) return;

 const suffixesLangues = {
  fr: "",
  en: "En",
  es: "Es",
  zh: "Zh",
  ja: "Ja",
  pl: "Pl",
  ru: "Ru",
  ar: "Ar",
  it: "It",
  de: "De"
};

  const suffixe = suffixesLangues[langueActuelle] || "";

  const titreOeuvre =
    suffixe && oeuvreActuelle["titre" + suffixe]
      ? oeuvreActuelle["titre" + suffixe]
      : oeuvreActuelle.titre;

  const sujet =
    `Demande d’information — ${titreOeuvre}`;

  const message =
    `Bonjour,

Je souhaite obtenir des informations concernant l’œuvre « ${titreOeuvre} » de David-Romain Levasseur.

Cordialement,`;

  const mailto =
    `mailto:sas-dlr@orange.fr?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(message)}`;

  window.location.href = mailto;
});
navContact.addEventListener("click", async (e) => {
    e.preventDefault();

    if (busy) return;

    contactArtworkRequest.textContent = "";
    oeuvreDemandee = "";

    busy = true;
    await fadeTo("contact");
    busy = false;
});
pageBackButtons.forEach(button => {
  button.addEventListener("click", async () => {
    if (busy) return;

    busy = true;

    const retour = scenePrecedente || "vestibule";

    await fadeTo(retour);

    busy = false;
  });
});
navAccueil.addEventListener("click", async (e) => {
  e.preventDefault();

  if (busy) return;

  busy = true;

  facadeImage.src = resolvedFacadeFrames[0];

  await fadeTo("facade");

  busy = false;
});
navOeuvres.addEventListener("click", async (e) => {
    e.preventDefault();

    if (busy) return;

    busy = true;
    await fadeTo("vestibule");
    busy = false;
});
navToutesOeuvres.addEventListener("click", async (e) => {
  e.preventDefault();

  if (busy) return;

  afficherToutesLesOeuvres();

  busy = true;
  await fadeTo("toutes-oeuvres");
  busy = false;
});
/* ---------------------------------------------------------
   LANGUES FR / EN
--------------------------------------------------------- */

const langFr = document.getElementById("lang-fr");
const langEn = document.getElementById("lang-en");
const langMore = document.getElementById("lang-more");
const languageMenu = document.getElementById("language-menu");

let langueActuelle = "fr";

const traductions = {
  fr: {
    allArtworksKicker: "COLLECTION",
    allArtworksTitle: "Toute la collection",
    allArtworksIntro: "Découvrez l’ensemble des sculptures de David-Romain Levasseur.",
    allArtworksFilterAll: "Toutes",
    accueil: "Accueil",
    oeuvres: "Univers",
    retourCollection: "Retour à la collection",
voirFicheComplete: "Voir la fiche complète",
    toutesOeuvres: "Collection",
    artiste: "L’Artiste",
    demarche: "Démarche",
    atelier: "Atelier",
    expositions: "Expositions",
    presse: "Presse",
    contact: "Contact",

    galerieVirtuelle: "Galerie virtuelle",
    sculpteur: "Sculpteur",
    entree: "Entrée",

bienvenueKicker: "De la matière à l’émotion",
bienvenueTitre: "Bienvenue",
bienvenueTexte: "Entrez dans un univers où l’inox, l’acier et la lumière deviennent présence, symbole et émotion.",
passerSeuil: "Passer le seuil",

vestibuleKicker: "La galerie",
choisirUnivers: "Choisissez votre univers",
personnages: "Les Personnages",
coeurs: "Les Cœurs",
symboliques: "Le Symbolique",
monumentales: "Les Monumentales",
nature: "La Nature symbole",
retourEntree: "Retour à l’entrée",

universKicker: "Univers",
retourVestibule: "Retour aux univers",
decouvrirOeuvres: "Découvrir les autres œuvres",

oeuvreKicker: "Œuvre",
retourUnivers: "Retour à l’univers",
retourArriere: "Retour en arrière",
demandeInformation: "Demande d’information",
poidsLabel: "Poids",
anneeLabel: "Année",
hauteurLabel: "H",
largeurLabel: "L",
profondeurLabel: "P",
diametreLabel: "Ø",
artistKicker: "LE SCULPTEUR",
artistIntro: "La matière comme langage.<br>La sculpture comme fragment de pensée.",
artistHeading: "L’Artiste",
artistText1: "Sculpteur depuis près de trente ans, David-Romain Levasseur travaille principalement l’inox et l’acier.",
artistText2: "Son travail naît de la matière, de la main et d’une recherche constante autour du symbole, du vivant et de la condition humaine.",
 demarcheKicker: "DÉMARCHE ARTISTIQUE",
demarcheTitle: "De la matière à l’émotion",
demarcheText1: "La matière n’est jamais une fin. Elle est le point de départ d’une idée, d’un symbole, d’une interrogation ou d’une émotion.",
demarcheText2: "L’inox et l’acier deviennent des fragments de pensée. Ils permettent de parler du vivant, de l’être humain, de ses contradictions, de ses fragilités et de ses aspirations.",
demarcheText3: "Chaque sculpture naît d’une rencontre entre une idée et la matière, puis se construit directement par la main, dans l’atelier.",

gesteKicker: "LE GESTE",
gesteTitle: "La main avant la machine",
gesteText1: "Dans mon atelier, il n’y a ni intelligence artificielle, ni imprimante 3D, ni découpe laser, ni commande numérique. Seulement un marteau, une enclume, un poste à souder, une perceuse et une disqueuse.",
gesteText2: "Avec ces quelques outils, je réalise des sculptures, parfois monumentales, où chaque courbe, chaque soudure et chaque détail portent la trace du geste humain.",
gesteText3: "Je ne cherche pas à démontrer ce que la technologie peut faire. Je cherche à montrer ce que la main est encore capable de créer.",
gesteQuote: "La main pense avant la machine.",
gesteText4: "Chaque sculpture commence par une matière vierge : une feuille, un tube, une plaque d’acier ou d’inox. Je coupe, je forme, je frappe, je soude, je polis. Peu à peu, la matière quitte sa fonction première pour devenir une présence, un symbole, une pensée.",
gesteEnding: "Tout part de presque rien.<br>Et une nouvelle aventure commence.", atelierKicker: "L’ATELIER",
atelierTitle: "Là où la matière prend forme",
atelierText1: "L’atelier est le lieu où l’idée rencontre la matière. C’est ici que l’acier et l’inox sont coupés, formés, soudés, martelés puis polis jusqu’à devenir sculpture.",
atelierText2: "Chaque œuvre conserve la trace de sa fabrication : les tensions du métal, les soudures, les reprises, les gestes successifs qui construisent peu à peu sa présence.",
atelierCaption: "Ici, chaque œuvre commence par un geste.",
atelierVideoTitle: "LE GESTE EN MOUVEMENT",
/* EXPOSITIONS */

expositionsKicker: "EXPOSITIONS",
expositionsTitle: "Les œuvres dans l’espace",
expositionsText: "Une sélection d’expositions et de rencontres où les sculptures de David-Romain Levasseur ont pris place dans l’espace.",

expositionsItems: [
  ["« Et la lumière fut »", "Centre Culturel Christiane Peugeot — Paris"],
  ["48e Salon du Vésinet", "Théâtre du Vésinet — Le Vésinet"],
  ["5e Biennale d’Art Contemporain de Nolay", "Nolay"],
  ["74e Salon du Groupement des Artistes du Beaujolais", "Villefranche-sur-Saône"],
  ["Invité d’honneur — Salon Art et Couleurs", "Jassans-Riottier"],
  ["L’Estival des Arts et des Sens", "Participation à l’exposition"],
  ["Salon d’Automne — Champs-Élysées", "Paris — Sous le parrainage de Georges Wolinski"],
  ["Invité d’honneur — 12e Biennale de La Palette", "Jassans-Riottier"],
  ["L’Art dans tous ses États", "Gleizé"],
  ["Art ALP", "Palais de Bondy — Lyon"],
  ["Courant d’Art", "Bron"],
  ["Journées Européennes des Métiers d’Art", "Château de Fareins"],
  ["82e Salon du Groupement des Artistes Beaujolais", "Villefranche-sur-Saône — Présentation de « La religieuse »"],
  ["Sculpnature — Bourg-en-Bresse", "Exposition de sculptures à Bourg-en-Bresse"],
  ["Journée Nationale des Artistes — À venir", "2 au 4 octobre 2026 — Atelier David-Romain Levasseur"]
],
presseKicker: "PRESSE",
presseTitle: "Regards sur le travail",
presseText1: "Articles, publications et regards portés sur le travail de David-Romain Levasseur.",
presseText2: "Une sélection de parutions consacrées aux sculptures, aux expositions et au parcours de l’artiste.",
/* NOUVELLES CARTES PRESSE */

presseMetalFlashTitle: "David-Romain Levasseur dans Métal Flash",
presseMetalFlashMedia: "MÉTAL FLASH",
presseMetalFlashDescription: "Présentation du travail de sculpture sur inox et du parcours de David-Romain Levasseur.",

pressePatrioteTitle: "Une 81e édition pour le Salon du Groupement des Artistes Beaujolais",
pressePatrioteMedia: "LE PATRIOTE",
pressePatrioteDescription: "Article consacré au Salon du Groupement des Artistes Beaujolais et aux artistes présentés lors de l’édition 2022.",

presseSalonAutomneTitle: "Salon d’Automne — Champs-Élysées",
presseSalonAutomneMedia: "AFFICHE D’EXPOSITION",
presseSalonAutomneDescription: "Participation au Salon d’Automne 2014 sur les Champs-Élysées à Paris, sous le parrainage de Georges Wolinski.",
presseReportagesKicker: "PRESSE & REPORTAGES",
presseReportagesTitle: "Dans la presse",

pressePublicationsKicker: "PUBLICATIONS & CATALOGUES",
pressePublicationsTitle: "Éditions & sélections",
presseCatalogueTitle: "ART ALP — Palais de Bondy, Lyon",
presseCatalogueMedia: "CATALOGUE D’EXPOSITION",
presseCatalogueDescription: "David-Romain Levasseur est présenté dans le catalogue avec la sculpture « Le cœur léger ».",
presseCatalogueLink: "Voir le catalogue →",
presseParcoursKicker: "PARCOURS",
presseParcoursTitle: "Expositions & distinctions",
presseDate1: "20 NOVEMBRE 2012",
presseArticleTitle1: "David-Romain Levasseur sculpte de gigantesques œuvres en inox",
presseDescription1: "Portrait consacré au travail de David-Romain Levasseur et à ses sculptures monumentales en inox.",
presseLink1: "Lire l’article →",

presseDate2: "3 AVRIL 2020",
presseArticleTitle2: "Sculpteur sur inox, il crée « In fine confiné »",
presseDescription2: "Retour sur la naissance d’« In fine confiné » et sur les différentes étapes de sa fabrication.",
presseLink2: "Lire l’article →",

presseDate3: "27 MARS 2023",
presseArticleTitle3: "Un sculpteur expert de l’inox veut faire de son jardin une maison d’artistes",
presseDescription3: "Rencontre autour de l’atelier, du parcours et du travail de l’inox de David-Romain Levasseur.",
presseLink3: "Lire l’article →",

presseDate4: "22 OCTOBRE 2023",
presseArticleTitle4: "Quarante artistes au Salon d’automne du Groupement des Artistes Beaujolais",
presseDescription4: "« La religieuse », sculpture en inox de Romain Levasseur, est présentée parmi les œuvres du Salon et reçoit le Prix de la Ville de Villefranche.",
presseLink4: "Voir la publication →",
presseTimelineTitle1: "« Et la lumière fut »",
presseTimelineText1: "Centre Culturel Christiane Peugeot — Paris",

presseTimelineTitle2: "48e Salon du Vésinet",
presseTimelineText2: "Théâtre du Vésinet — Le Vésinet",

presseTimelineTitle3: "5e Biennale d’Art Contemporain de Nolay",
presseTimelineText3: "Nolay",

presseTimelineTitle4: "Prix Bernard Perrut",
presseTimelineText4: "74e Salon du Groupement des Artistes du Beaujolais — Villefranche-sur-Saône",

presseTimelineTitle5: "Invité d’honneur — Salon Art et Couleurs",
presseTimelineText5: "Jassans-Riottier",

presseTimelineTitle6: "Salon d’Automne",
presseTimelineText6: "Champs-Élysées — Paris",

presseTimelineTitle7: "Invité d’honneur — 12e Biennale de La Palette",
presseTimelineText7: "Jassans-Riottier",

presseTimelineTitle8: "Prix de la Ville de Villefranche",
presseTimelineText8: "Villefranche-sur-Saône",

presseTimelineTitle9: "Premier Prix des Charmes de Lugny",
presseTimelineText9: "Lugny",

presseTimelineTitle10: "Prix Élisabeth Lamure",
presseTimelineText10: "Villefranche-sur-Saône",

presseTimelineTitle11: "L’Art dans tous ses États",
presseTimelineText11: "Gleizé",

presseTimelineTitle12: "Prix de l’Expression Artistique Locale",
presseTimelineText12: "Villefranche-sur-Saône",

presseTimelineTitle13: "Trophée de l’Art Poétique Oratoire",

presseTimelineTitle14: "Art ALP",
presseTimelineText14: "Palais de Bondy — Lyon",

presseTimelineTitle15: "Courant d’Art",
presseTimelineText15: "Bron",

presseTimelineTitle16: "Journées Européennes des Métiers d’Art",
presseTimelineText16: "Château de Fareins",

presseTimelineTitle17: "Prix de la Ville de Villefranche",
presseTimelineText17: "« La religieuse » — 82e Salon du Groupement des Artistes Beaujolais — Villefranche-sur-Saône",
presse2025BookTitle: "Parution de « L’Art comme Écho du Monde »",
presse2025BookText: "Parution du premier roman de David-Romain Levasseur.",
presse2025BookTitle: "Parution de « L’Art comme Écho du Monde »",
presse2025BookText: "Parution du premier roman de David-Romain Levasseur.",

presseTimelineTitle18: "Artmajeur",
presseArtmajeurText: "Présentation des œuvres sur la plateforme internationale d’art contemporain Artmajeur.",

presseTimelineTitle19: "Saatchi Art",
presseSaatchiText: "Présentation des œuvres sur la plateforme internationale Saatchi Art.",

presseAkounTitle: "Certification de cote artistique Akoun",
presseAkounText: "Cotation artistique Akoun.",

presseAslTitle: "Médaille Arts-Sciences-Lettres",
presseAslText: "Distinction décernée par la Société académique Arts-Sciences-Lettres.",

presseJnaTitle: "Journée Nationale des Artistes",
presseJnaText: "Participation à la Journée Nationale des Artistes.",

presseTimelineTitle20: "Sculpnature — Bourg-en-Bresse",
presseSculpnatureText: "Exposition de sculptures à Bourg-en-Bresse.",

contactKicker: "CONTACT",

contactKicker: "CONTACT",
contactTitle: "Entrer en relation",
contactText: "Pour une exposition, une acquisition, un projet monumental, une collaboration ou toute demande d’information.",
contactLabelArtiste: "ARTISTE",
contactLabelEmail: "EMAIL",
contactLabelTelephone: "TÉLÉPHONE",
contactLabelAtelier: "ATELIER",
contactAddress: "2603 route de Belleville<br>01090 Guéreins — France",
contactLabelReseaux: "RÉSEAUX & PLATEFORMES",
contactLabelProfessionnel: "INFORMATIONS PROFESSIONNELLES",
galleryDesignTitle: "CONCEPTION DE LA GALERIE",
galleryDesignText: "Direction artistique — David-Romain Levasseur<br>Photographies — David-Romain Levasseur<br>Conception & développement web — David-Romain Levasseur<br>© 2026 David-Romain Levasseur — Tous droits réservés.",
contactOeuvreConcernee: "Œuvre concernée"
},

it: {
  allArtworksKicker: "COLLEZIONE",
  allArtworksTitle: "Tutta la collezione",
  allArtworksIntro: "Scoprite l’insieme delle sculture di David-Romain Levasseur.",
  allArtworksFilterAll: "Tutte",
  accueil: "Home",
  oeuvres: "Universi",
  retourCollection: "Torna alla collezione",
  voirFicheComplete: "Vedi la scheda completa",
  toutesOeuvres: "Collezione",
  artiste: "L’Artista",
  demarche: "Ricerca artistica",
  atelier: "Atelier",
  expositions: "Mostre",
  presse: "Stampa",
  contact: "Contatti",

  galerieVirtuelle: "Galleria virtuale",
  sculpteur: "Scultore",
  entree: "Entrata",

  bienvenueKicker: "Dalla materia all’emozione",
  bienvenueTitre: "Benvenuti",
  bienvenueTexte: "Entrate in un universo in cui l’acciaio inox, l’acciaio e la luce diventano presenza, simbolo ed emozione.",
  passerSeuil: "Varcare la soglia",

  vestibuleKicker: "La galleria",
  choisirUnivers: "Scegliete il vostro universo",
  personnages: "I Personaggi",
  coeurs: "I Cuori",
  symboliques: "Il Simbolico",
  monumentales: "Le Monumentali",
  nature: "La Natura simbolica",
  retourEntree: "Torna all’entrata",

  universKicker: "Universo",
  retourVestibule: "Torna agli universi",
  decouvrirOeuvres: "Scopri le altre opere",

  oeuvreKicker: "Opera",
  retourUnivers: "Torna all’universo",
  retourArriere: "Indietro",
  demandeInformation: "Richiesta di informazioni",
  poidsLabel: "Peso",
  anneeLabel: "Anno",
  hauteurLabel: "H",
  largeurLabel: "L",
  profondeurLabel: "P",
  diametreLabel: "Ø",

  artistKicker: "LO SCULTORE",
  artistIntro: "La materia come linguaggio.<br>La scultura come frammento di pensiero.",
  artistHeading: "L’Artista",
  artistText1: "Scultore da quasi trent’anni, David-Romain Levasseur lavora principalmente l’acciaio inox e l’acciaio.",
  artistText2: "Il suo lavoro nasce dalla materia, dalla mano e da una ricerca costante intorno al simbolo, al vivente e alla condizione umana.",

  demarcheKicker: "RICERCA ARTISTICA",
  demarcheTitle: "Dalla materia all’emozione",
  demarcheText1: "La materia non è mai un fine. È il punto di partenza di un’idea, di un simbolo, di un interrogativo o di un’emozione.",
  demarcheText2: "L’acciaio inox e l’acciaio diventano frammenti di pensiero. Permettono di parlare del vivente, dell’essere umano, delle sue contraddizioni, delle sue fragilità e delle sue aspirazioni.",
  demarcheText3: "Ogni scultura nasce dall’incontro tra un’idea e la materia, per poi costruirsi direttamente attraverso la mano, nell’atelier.",

  gesteKicker: "IL GESTO",
  gesteTitle: "La mano prima della macchina",
  gesteText1: "Nel mio atelier non ci sono né intelligenza artificiale, né stampante 3D, né taglio laser, né controllo numerico. Soltanto un martello, un’incudine, una saldatrice, un trapano e una smerigliatrice.",
  gesteText2: "Con questi pochi strumenti realizzo sculture, talvolta monumentali, in cui ogni curva, ogni saldatura e ogni dettaglio portano la traccia del gesto umano.",
  gesteText3: "Non cerco di dimostrare ciò che la tecnologia può fare. Cerco di mostrare ciò che la mano è ancora capace di creare.",
  gesteQuote: "La mano pensa prima della macchina.",
  gesteText4: "Ogni scultura comincia da una materia grezza: una lamiera, un tubo, una lastra di acciaio o di acciaio inox. Taglio, formo, martello, saldo, lucido. Poco a poco, la materia abbandona la sua funzione originaria per diventare una presenza, un simbolo, un pensiero.",
  gesteEnding: "Tutto nasce da quasi nulla.<br>E comincia una nuova avventura.",

  atelierKicker: "L’ATELIER",
  atelierTitle: "Dove la materia prende forma",
  atelierText1: "L’atelier è il luogo in cui l’idea incontra la materia. È qui che l’acciaio e l’acciaio inox vengono tagliati, formati, saldati, martellati e infine lucidati fino a diventare scultura.",
  atelierText2: "Ogni opera conserva la traccia della sua realizzazione: le tensioni del metallo, le saldature, le riprese e i gesti successivi che costruiscono poco a poco la sua presenza.",
  atelierCaption: "Qui, ogni opera comincia con un gesto.",
  atelierVideoTitle: "IL GESTO IN MOVIMENTO",

  /* ESPOSIZIONI */

  expositionsKicker: "MOSTRE",
  expositionsTitle: "Le opere nello spazio",
  expositionsText: "Una selezione di mostre e incontri in cui le sculture di David-Romain Levasseur hanno preso posto nello spazio.",

  expositionsItems: [
  ["« E la luce fu »", "Centre Culturel Christiane Peugeot — Parigi"],
  ["48° Salon du Vésinet", "Théâtre du Vésinet — Le Vésinet"],
  ["5ª Biennale d’Arte Contemporanea di Nolay", "Nolay"],
  ["74° Salon du Groupement des Artistes du Beaujolais", "Villefranche-sur-Saône"],
  ["Ospite d’onore — Salon Art et Couleurs", "Jassans-Riottier"],
  ["L’Estival des Arts et des Sens", "Partecipazione alla mostra"],
  ["Salon d’Automne — Champs-Élysées", "Parigi — Con il patrocinio di Georges Wolinski"],
  ["Ospite d’onore — 12ª Biennale de La Palette", "Jassans-Riottier"],
  ["L’Art dans tous ses États", "Gleizé"],
  ["Art ALP", "Palais de Bondy — Lione"],
  ["Courant d’Art", "Bron"],
  ["Giornate Europee dei Mestieri d’Arte", "Château de Fareins"],
  ["82° Salon du Groupement des Artistes Beaujolais", "Villefranche-sur-Saône — Presentazione di « La religieuse »"],
  ["Sculpnature — Bourg-en-Bresse", "Mostra di sculture a Bourg-en-Bresse"],
  ["Giornata Nazionale degli Artisti — Prossimamente", "Dal 2 al 4 ottobre 2026 — Atelier David-Romain Levasseur"]
],
  presseKicker: "STAMPA",
  presseTitle: "Sguardi sul lavoro",
  presseText1: "Articoli, pubblicazioni e sguardi dedicati al lavoro di David-Romain Levasseur.",
  presseText2: "Una selezione di pubblicazioni dedicate alle sculture, alle mostre e al percorso dell’artista.",

  /* NUOVE SCHEDE STAMPA */

  presseMetalFlashTitle: "David-Romain Levasseur su Métal Flash",
  presseMetalFlashMedia: "MÉTAL FLASH",
  presseMetalFlashDescription: "Presentazione del lavoro di scultura in acciaio inox e del percorso di David-Romain Levasseur.",

  pressePatrioteTitle: "L’81ª edizione del Salon du Groupement des Artistes Beaujolais",
  pressePatrioteMedia: "LE PATRIOTE",
  pressePatrioteDescription: "Articolo dedicato al Salon du Groupement des Artistes Beaujolais e agli artisti presentati nell’edizione 2022.",

  presseSalonAutomneTitle: "Salon d’Automne — Champs-Élysées",
  presseSalonAutomneMedia: "MANIFESTO DELLA MOSTRA",
  presseSalonAutomneDescription: "Partecipazione al Salon d’Automne 2014 sugli Champs-Élysées a Parigi, con il patrocinio di Georges Wolinski.",

  presseReportagesKicker: "STAMPA & SERVIZI",
  presseReportagesTitle: "Sulla stampa",

  pressePublicationsKicker: "PUBBLICAZIONI & CATALOGHI",
  pressePublicationsTitle: "Edizioni & selezioni",
  presseCatalogueTitle: "ART ALP — Palais de Bondy, Lione",
  presseCatalogueMedia: "CATALOGO DELLA MOSTRA",
  presseCatalogueDescription: "David-Romain Levasseur è presentato nel catalogo con la scultura « Le cœur léger ».",
  presseCatalogueLink: "Vedi il catalogo →",

  presseParcoursKicker: "PERCORSO",
  presseParcoursTitle: "Mostre & riconoscimenti",

  presseDate1: "20 NOVEMBRE 2012",
  presseArticleTitle1: "David-Romain Levasseur scolpisce gigantesche opere in acciaio inox",
  presseDescription1: "Ritratto dedicato al lavoro di David-Romain Levasseur e alle sue sculture monumentali in acciaio inox.",
  presseLink1: "Leggi l’articolo →",

  presseDate2: "3 APRILE 2020",
  presseArticleTitle2: "Scultore dell’acciaio inox, crea « In fine confiné »",
  presseDescription2: "La nascita di « In fine confiné » e le diverse fasi della sua realizzazione.",
  presseLink2: "Leggi l’articolo →",

  presseDate3: "27 MARZO 2023",
  presseArticleTitle3: "Uno scultore esperto dell’acciaio inox vuole trasformare il suo giardino in una casa d’artisti",
  presseDescription3: "Incontro dedicato all’atelier, al percorso e al lavoro dell’acciaio inox di David-Romain Levasseur.",
  presseLink3: "Leggi l’articolo →",

  presseDate4: "22 OTTOBRE 2023",
  presseArticleTitle4: "Quaranta artisti al Salon d’Automne del Groupement des Artistes Beaujolais",
  presseDescription4: "« La religieuse », scultura in acciaio inox di Romain Levasseur, è presentata tra le opere del Salon e riceve il Premio della Città di Villefranche.",
  presseLink4: "Vedi la pubblicazione →",

  presseTimelineTitle1: "« Et la lumière fut »",
  presseTimelineText1: "Centre Culturel Christiane Peugeot — Parigi",

  presseTimelineTitle2: "48° Salon du Vésinet",
  presseTimelineText2: "Théâtre du Vésinet — Le Vésinet",

  presseTimelineTitle3: "5ª Biennale d’Arte Contemporanea di Nolay",
  presseTimelineText3: "Nolay",

  presseTimelineTitle4: "Premio Bernard Perrut",
  presseTimelineText4: "74° Salon du Groupement des Artistes du Beaujolais — Villefranche-sur-Saône",

  presseTimelineTitle5: "Ospite d’onore — Salon Art et Couleurs",
  presseTimelineText5: "Jassans-Riottier",

  presseTimelineTitle6: "Salon d’Automne",
  presseTimelineText6: "Champs-Élysées — Parigi",

  presseTimelineTitle7: "Ospite d’onore — 12ª Biennale de La Palette",
  presseTimelineText7: "Jassans-Riottier",

  presseTimelineTitle8: "Premio della Città di Villefranche",
  presseTimelineText8: "Villefranche-sur-Saône",

  presseTimelineTitle9: "Primo Premio des Charmes de Lugny",
  presseTimelineText9: "Lugny",

  presseTimelineTitle10: "Premio Élisabeth Lamure",
  presseTimelineText10: "Villefranche-sur-Saône",

  presseTimelineTitle11: "L’Art dans tous ses États",
  presseTimelineText11: "Gleizé",

  presseTimelineTitle12: "Premio dell’Espressione Artistica Locale",
  presseTimelineText12: "Villefranche-sur-Saône",

  presseTimelineTitle13: "Trofeo dell’Arte Poetica Oratoria",

  presseTimelineTitle14: "Art ALP",
  presseTimelineText14: "Palais de Bondy — Lione",

  presseTimelineTitle15: "Courant d’Art",
  presseTimelineText15: "Bron",

  presseTimelineTitle16: "Giornate Europee dei Mestieri d’Arte",
  presseTimelineText16: "Château de Fareins",

  presseTimelineTitle17: "Premio della Città di Villefranche",
  presseTimelineText17: "« La religieuse » — 82° Salon du Groupement des Artistes Beaujolais — Villefranche-sur-Saône",

  presse2025BookTitle: "Pubblicazione di « L’Art comme Écho du Monde »",
  presse2025BookText: "Pubblicazione del primo romanzo di David-Romain Levasseur.",

  presseTimelineTitle18: "Artmajeur",
  presseArtmajeurText: "Presentazione delle opere sulla piattaforma internazionale d’arte contemporanea Artmajeur.",

  presseTimelineTitle19: "Saatchi Art",
  presseSaatchiText: "Presentazione delle opere sulla piattaforma internazionale Saatchi Art.",

  presseAkounTitle: "Certificazione della quotazione artistica Akoun",
  presseAkounText: "Quotazione artistica Akoun.",

  presseAslTitle: "Medaglia Arts-Sciences-Lettres",
  presseAslText: "Riconoscimento conferito dalla Société académique Arts-Sciences-Lettres.",

  presseJnaTitle: "Giornata Nazionale degli Artisti",
  presseJnaText: "Partecipazione alla Giornata Nazionale degli Artisti.",

  presseTimelineTitle20: "Sculpnature — Bourg-en-Bresse",
  presseSculpnatureText: "Mostra di sculture a Bourg-en-Bresse.",

  contactKicker: "CONTATTI",
  contactTitle: "Entrare in contatto",
  contactText: "Per una mostra, un’acquisizione, un progetto monumentale, una collaborazione o qualsiasi richiesta di informazioni.",
  contactLabelArtiste: "ARTISTA",
  contactLabelEmail: "EMAIL",
  contactLabelTelephone: "TELEFONO",
  contactLabelAtelier: "ATELIER",
  contactAddress: "2603 route de Belleville<br>01090 Guéreins — Francia",
  contactLabelReseaux: "SOCIAL NETWORK & PIATTAFORME",
  contactLabelProfessionnel: "INFORMAZIONI PROFESSIONALI",
  galleryDesignTitle: "PROGETTAZIONE DELLA GALLERIA",
  galleryDesignText: "Direzione artistica — David-Romain Levasseur<br>Fotografie — David-Romain Levasseur<br>Progettazione e sviluppo web — David-Romain Levasseur<br>© 2026 David-Romain Levasseur — Tutti i diritti riservati.",
  contactOeuvreConcernee: "Opera interessata"
},

de: {
  allArtworksKicker: "SAMMLUNG",
  allArtworksTitle: "Die gesamte Sammlung",
  allArtworksIntro: "Entdecken Sie sämtliche Skulpturen von David-Romain Levasseur.",
  allArtworksFilterAll: "Alle",
  accueil: "Startseite",
  oeuvres: "Welten",
  retourCollection: "Zurück zur Sammlung",
  voirFicheComplete: "Vollständige Werkdetails",
  toutesOeuvres: "Sammlung",
  artiste: "Der Künstler",
  demarche: "Künstlerischer Ansatz",
  atelier: "Atelier",
  expositions: "Ausstellungen",
  presse: "Presse",
  contact: "Kontakt",

  galerieVirtuelle: "Virtuelle Galerie",
  sculpteur: "Bildhauer",
  entree: "Eintreten",

  bienvenueKicker: "Von der Materie zur Emotion",
  bienvenueTitre: "Willkommen",
  bienvenueTexte: "Treten Sie ein in eine Welt, in der Edelstahl, Stahl und Licht zu Präsenz, Symbol und Emotion werden.",
  passerSeuil: "Die Schwelle überschreiten",

  vestibuleKicker: "Die Galerie",
  choisirUnivers: "Wählen Sie Ihre Welt",
  personnages: "Die Figuren",
  coeurs: "Die Herzen",
  symboliques: "Das Symbolische",
  monumentales: "Die Monumentalen",
  nature: "Die symbolische Natur",
  retourEntree: "Zurück zum Eingang",

  universKicker: "Welt",
  retourVestibule: "Zurück zu den Welten",
  decouvrirOeuvres: "Weitere Werke entdecken",

  oeuvreKicker: "Werk",
  retourUnivers: "Zurück zur Welt",
  retourArriere: "Zurück",
  demandeInformation: "Informationen anfragen",
  poidsLabel: "Gewicht",
  anneeLabel: "Jahr",
  hauteurLabel: "H",
  largeurLabel: "B",
  profondeurLabel: "T",
  diametreLabel: "Ø",

  artistKicker: "DER BILDHAUER",
  artistIntro: "Materie als Sprache.<br>Skulptur als Fragment eines Gedankens.",
  artistHeading: "Der Künstler",
  artistText1: "Seit fast dreißig Jahren arbeitet der Bildhauer David-Romain Levasseur hauptsächlich mit Edelstahl und Stahl.",
  artistText2: "Seine Arbeit entsteht aus der Materie, aus der Hand und aus einer kontinuierlichen Auseinandersetzung mit Symbolik, dem Lebendigen und der menschlichen Existenz.",

  demarcheKicker: "KÜNSTLERISCHER ANSATZ",
  demarcheTitle: "Von der Materie zur Emotion",
  demarcheText1: "Die Materie ist niemals das Ziel. Sie ist der Ausgangspunkt einer Idee, eines Symbols, einer Frage oder einer Emotion.",
  demarcheText2: "Edelstahl und Stahl werden zu Gedankenfragmenten. Sie ermöglichen es, vom Lebendigen, vom Menschen, von seinen Widersprüchen, seiner Verletzlichkeit und seinen Sehnsüchten zu erzählen.",
  demarcheText3: "Jede Skulptur entsteht aus der Begegnung einer Idee mit der Materie und wird anschließend im Atelier unmittelbar von Hand geschaffen.",

  gesteKicker: "DIE GESTE",
  gesteTitle: "Die Hand vor der Maschine",
  gesteText1: "In meinem Atelier gibt es weder künstliche Intelligenz noch 3D-Drucker, Laserschneider oder CNC-Maschinen. Nur einen Hammer, einen Amboss, ein Schweißgerät, eine Bohrmaschine und einen Winkelschleifer.",
  gesteText2: "Mit diesen wenigen Werkzeugen schaffe ich Skulpturen, teilweise von monumentalen Dimensionen, bei denen jede Kurve, jede Schweißnaht und jedes Detail die Spur der menschlichen Hand trägt.",
  gesteText3: "Ich möchte nicht zeigen, was Technologie leisten kann. Ich möchte zeigen, was die menschliche Hand noch immer zu erschaffen vermag.",
  gesteQuote: "Die Hand denkt vor der Maschine.",
  gesteText4: "Jede Skulptur beginnt mit einem unbearbeiteten Material: einem Blech, einem Rohr, einer Stahl- oder Edelstahlplatte. Ich schneide, forme, hämmere, schweiße und poliere. Nach und nach verliert die Materie ihre ursprüngliche Funktion und wird zu einer Präsenz, einem Symbol, einem Gedanken.",
  gesteEnding: "Alles beginnt mit fast nichts.<br>Und ein neues Abenteuer beginnt.",

  atelierKicker: "DAS ATELIER",
  atelierTitle: "Wo die Materie Gestalt annimmt",
  atelierText1: "Das Atelier ist der Ort, an dem die Idee auf die Materie trifft. Hier werden Stahl und Edelstahl geschnitten, geformt, geschweißt, gehämmert und schließlich poliert, bis daraus eine Skulptur entsteht.",
  atelierText2: "Jedes Werk bewahrt die Spuren seiner Entstehung: die Spannungen des Metalls, die Schweißnähte, die Überarbeitungen und die aufeinanderfolgenden Gesten, die ihm nach und nach seine Präsenz verleihen.",
  atelierCaption: "Hier beginnt jedes Werk mit einer Geste.",
  atelierVideoTitle: "DIE GESTE IN BEWEGUNG",

  /* AUSSTELLUNGEN */

  expositionsKicker: "AUSSTELLUNGEN",
  expositionsTitle: "Die Werke im Raum",
  expositionsText: "Eine Auswahl von Ausstellungen und Begegnungen, bei denen die Skulpturen von David-Romain Levasseur ihren Platz im Raum gefunden haben.",

expositionsItems: [
  ["« Und es ward Licht »", "Centre Culturel Christiane Peugeot — Paris"],
  ["48. Salon du Vésinet", "Théâtre du Vésinet — Le Vésinet"],
  ["5. Biennale für zeitgenössische Kunst in Nolay", "Nolay"],
  ["74. Salon du Groupement des Artistes du Beaujolais", "Villefranche-sur-Saône"],
  ["Ehrengast — Salon Art et Couleurs", "Jassans-Riottier"],
  ["L’Estival des Arts et des Sens", "Teilnahme an der Ausstellung"],
  ["Salon d’Automne — Champs-Élysées", "Paris — Unter der Schirmherrschaft von Georges Wolinski"],
  ["Ehrengast — 12. Biennale de La Palette", "Jassans-Riottier"],
  ["L’Art dans tous ses États", "Gleizé"],
  ["Art ALP", "Palais de Bondy — Lyon"],
  ["Courant d’Art", "Bron"],
  ["Europäische Tage des Kunsthandwerks", "Château de Fareins"],
  ["82. Salon du Groupement des Artistes Beaujolais", "Villefranche-sur-Saône — Präsentation von « La religieuse »"],
  ["Sculpnature — Bourg-en-Bresse", "Skulpturenausstellung in Bourg-en-Bresse"],
  ["Nationaler Tag der Künstler — Demnächst", "2. bis 4. Oktober 2026 — Atelier David-Romain Levasseur"]
],

  presseKicker: "PRESSE",
  presseTitle: "Blicke auf das Werk",
  presseText1: "Artikel, Publikationen und Perspektiven auf das Werk von David-Romain Levasseur.",
  presseText2: "Eine Auswahl von Veröffentlichungen über die Skulpturen, Ausstellungen und den künstlerischen Werdegang.",

  /* NEUE PRESSEKARTEN */

  presseMetalFlashTitle: "David-Romain Levasseur in Métal Flash",
  presseMetalFlashMedia: "MÉTAL FLASH",
  presseMetalFlashDescription: "Vorstellung der Edelstahlskulpturen und des künstlerischen Werdegangs von David-Romain Levasseur.",

  pressePatrioteTitle: "Die 81. Ausgabe des Salon du Groupement des Artistes Beaujolais",
  pressePatrioteMedia: "LE PATRIOTE",
  pressePatrioteDescription: "Artikel über den Salon du Groupement des Artistes Beaujolais und die Künstler der Ausgabe 2022.",

  presseSalonAutomneTitle: "Salon d’Automne — Champs-Élysées",
  presseSalonAutomneMedia: "AUSSTELLUNGSPLAKAT",
  presseSalonAutomneDescription: "Teilnahme am Salon d’Automne 2014 auf den Champs-Élysées in Paris unter der Schirmherrschaft von Georges Wolinski.",

  presseReportagesKicker: "PRESSE & REPORTAGEN",
  presseReportagesTitle: "In der Presse",

  pressePublicationsKicker: "PUBLIKATIONEN & KATALOGE",
  pressePublicationsTitle: "Publikationen & Auswahl",
  presseCatalogueTitle: "ART ALP — Palais de Bondy, Lyon",
  presseCatalogueMedia: "AUSSTELLUNGSKATALOG",
  presseCatalogueDescription: "David-Romain Levasseur wird im Katalog mit der Skulptur « Le cœur léger » vorgestellt.",
  presseCatalogueLink: "Katalog ansehen →",

  presseParcoursKicker: "WERDEGANG",
  presseParcoursTitle: "Ausstellungen & Auszeichnungen",

  presseDate1: "20. NOVEMBER 2012",
  presseArticleTitle1: "David-Romain Levasseur schafft monumentale Skulpturen aus Edelstahl",
  presseDescription1: "Porträt über die Arbeit von David-Romain Levasseur und seine monumentalen Skulpturen aus Edelstahl.",
  presseLink1: "Artikel lesen →",

  presseDate2: "3. APRIL 2020",
  presseArticleTitle2: "Der Edelstahlbildhauer schafft « In fine confiné »",
  presseDescription2: "Einblick in die Entstehung von « In fine confiné » und die verschiedenen Phasen seiner Herstellung.",
  presseLink2: "Artikel lesen →",

  presseDate3: "27. MÄRZ 2023",
  presseArticleTitle3: "Ein auf Edelstahl spezialisierter Bildhauer möchte seinen Garten in ein Künstlerhaus verwandeln",
  presseDescription3: "Begegnung rund um das Atelier, den Werdegang und die Arbeit mit Edelstahl von David-Romain Levasseur.",
  presseLink3: "Artikel lesen →",

  presseDate4: "22. OKTOBER 2023",
  presseArticleTitle4: "Vierzig Künstler beim Salon d’Automne des Groupement des Artistes Beaujolais",
  presseDescription4: "« La religieuse », eine Edelstahlskulptur von Romain Levasseur, wird im Salon präsentiert und erhält den Preis der Stadt Villefranche.",
  presseLink4: "Publikation ansehen →",

  presseTimelineTitle1: "« Et la lumière fut »",
  presseTimelineText1: "Centre Culturel Christiane Peugeot — Paris",

  presseTimelineTitle2: "48. Salon du Vésinet",
  presseTimelineText2: "Théâtre du Vésinet — Le Vésinet",

  presseTimelineTitle3: "5. Biennale für zeitgenössische Kunst in Nolay",
  presseTimelineText3: "Nolay",

  presseTimelineTitle4: "Bernard-Perrut-Preis",
  presseTimelineText4: "74. Salon du Groupement des Artistes du Beaujolais — Villefranche-sur-Saône",

  presseTimelineTitle5: "Ehrengast — Salon Art et Couleurs",
  presseTimelineText5: "Jassans-Riottier",

  presseTimelineTitle6: "Salon d’Automne",
  presseTimelineText6: "Champs-Élysées — Paris",

  presseTimelineTitle7: "Ehrengast — 12. Biennale de La Palette",
  presseTimelineText7: "Jassans-Riottier",

  presseTimelineTitle8: "Preis der Stadt Villefranche",
  presseTimelineText8: "Villefranche-sur-Saône",

  presseTimelineTitle9: "Erster Preis des Charmes de Lugny",
  presseTimelineText9: "Lugny",

  presseTimelineTitle10: "Élisabeth-Lamure-Preis",
  presseTimelineText10: "Villefranche-sur-Saône",

  presseTimelineTitle11: "L’Art dans tous ses États",
  presseTimelineText11: "Gleizé",

  presseTimelineTitle12: "Preis für lokalen künstlerischen Ausdruck",
  presseTimelineText12: "Villefranche-sur-Saône",

  presseTimelineTitle13: "Trophäe der poetischen Redekunst",

  presseTimelineTitle14: "Art ALP",
  presseTimelineText14: "Palais de Bondy — Lyon",

  presseTimelineTitle15: "Courant d’Art",
  presseTimelineText15: "Bron",

  presseTimelineTitle16: "Europäische Tage des Kunsthandwerks",
  presseTimelineText16: "Château de Fareins",

  presseTimelineTitle17: "Preis der Stadt Villefranche",
  presseTimelineText17: "« La religieuse » — 82. Salon du Groupement des Artistes Beaujolais — Villefranche-sur-Saône",

  presse2025BookTitle: "Veröffentlichung von « L’Art comme Écho du Monde »",
  presse2025BookText: "Veröffentlichung des ersten Romans von David-Romain Levasseur.",

  presseTimelineTitle18: "Artmajeur",
  presseArtmajeurText: "Präsentation der Werke auf der internationalen Plattform für zeitgenössische Kunst Artmajeur.",

  presseTimelineTitle19: "Saatchi Art",
  presseSaatchiText: "Präsentation der Werke auf der internationalen Plattform Saatchi Art.",

  presseAkounTitle: "Zertifizierung der Künstlerbewertung durch Akoun",
  presseAkounText: "Künstlerbewertung durch Akoun.",

  presseAslTitle: "Medaille Arts-Sciences-Lettres",
  presseAslText: "Auszeichnung der Société académique Arts-Sciences-Lettres.",

  presseJnaTitle: "Nationaler Tag der Künstler",
  presseJnaText: "Teilnahme am Nationalen Tag der Künstler.",

  presseTimelineTitle20: "Sculpnature — Bourg-en-Bresse",
  presseSculpnatureText: "Skulpturenausstellung in Bourg-en-Bresse.",

  contactKicker: "KONTAKT",
  contactTitle: "Kontakt aufnehmen",
  contactText: "Für eine Ausstellung, einen Ankauf, ein monumentales Projekt, eine Zusammenarbeit oder weitere Informationen.",
  contactLabelArtiste: "KÜNSTLER",
  contactLabelEmail: "E-MAIL",
  contactLabelTelephone: "TELEFON",
  contactLabelAtelier: "ATELIER",
  contactAddress: "2603 route de Belleville<br>01090 Guéreins — Frankreich",
  contactLabelReseaux: "SOZIALE NETZWERKE & PLATTFORMEN",
  contactLabelProfessionnel: "BERUFLICHE INFORMATIONEN",
  galleryDesignTitle: "KONZEPTION DER GALERIE",
  galleryDesignText: "Künstlerische Leitung — David-Romain Levasseur<br>Fotografien — David-Romain Levasseur<br>Konzeption & Webentwicklung — David-Romain Levasseur<br>© 2026 David-Romain Levasseur — Alle Rechte vorbehalten.",
  contactOeuvreConcernee: "Betreffendes Werk"
},

  en: {
    allArtworksKicker: "COLLECTION",
allArtworksTitle: "The complete collection",
allArtworksIntro: "Discover the complete collection of sculptures by David-Romain Levasseur.",
allArtworksFilterAll: "All",
    accueil: "Home",
    oeuvres: "Universes",
    retourCollection: "Back to the collection",
voirFicheComplete: "View full artwork",
   toutesOeuvres: "Collection",
    artiste: "The Artist",
    demarche: "Approach",
    atelier: "Studio",
    expositions: "Exhibitions",
    presse: "Press",
    contact: "Contact",

    galerieVirtuelle: "Virtual Gallery",
sculpteur: "Sculptor",
entree: "Enter",

bienvenueKicker: "From matter to emotion",
bienvenueTitre: "Welcome",
bienvenueTexte: "Enter a world where stainless steel, steel and light become presence, symbol and emotion.",
passerSeuil: "Cross the threshold",

vestibuleKicker: "The Gallery",
choisirUnivers: "Choose your universe",
personnages: "Characters",
coeurs: "Hearts",
symboliques: "The Symbolic",
monumentales: "Monumental Works",
nature: "Nature as Symbol",
retourEntree: "Back to entrance",

universKicker: "Universe",
retourVestibule: "Back to universes",
decouvrirOeuvres: "Discover the other works",
oeuvreKicker: "Artwork",
retourUnivers: "Back to the universe",
retourArriere: "Back",
demandeInformation: "Request information",
poidsLabel: "Weight",
anneeLabel: "Year",
hauteurLabel: "H",
largeurLabel: "W",
profondeurLabel: "D",
diametreLabel: "Ø",
artistKicker: "THE SCULPTOR",
artistIntro: "Matter as language.<br>Sculpture as a fragment of thought.",
artistHeading: "The Artist",
artistText1: "A sculptor for nearly thirty years, David-Romain Levasseur works mainly with stainless steel and steel.",
artistText2: "His work is born from matter, the hand, and a constant exploration of symbol, living forms and the human condition.",
 demarcheKicker: "ARTISTIC APPROACH",
demarcheTitle: "From matter to emotion",
demarcheText1: "Matter is never an end in itself. It is the starting point of an idea, a symbol, a question or an emotion.",
demarcheText2: "Stainless steel and steel become fragments of thought. They allow me to explore life, the human being, its contradictions, fragilities and aspirations.",
demarcheText3: "Each sculpture is born from an encounter between an idea and the material, then takes shape directly by hand in the studio.",

gesteKicker: "THE GESTURE",
gesteTitle: "The hand before the machine",
gesteText1: "In my studio, there is no artificial intelligence, no 3D printer, no laser cutting and no CNC machinery. Only a hammer, an anvil, a welding machine, a drill and an angle grinder.",
gesteText2: "With these few tools, I create sculptures, sometimes monumental, in which every curve, every weld and every detail bears the trace of the human hand.",
gesteText3: "I do not seek to demonstrate what technology can do. I seek to show what the human hand is still capable of creating.",
gesteQuote: "The hand thinks before the machine.",
gesteText4: "Each sculpture begins with raw material: a sheet, a tube, a plate of steel or stainless steel. I cut, shape, hammer, weld and polish. Little by little, the material leaves its original function behind to become a presence, a symbol, a thought.",
gesteEnding: "Everything begins with almost nothing.<br>And a new adventure begins.",
atelierKicker: "THE STUDIO",
atelierTitle: "Where matter takes shape",
atelierText1: "The studio is where the idea meets the material. Here, steel and stainless steel are cut, shaped, welded, hammered and then polished until they become sculpture.",
atelierText2: "Each work retains the traces of its making: the tensions in the metal, the welds, the reworking and the successive gestures that gradually build its presence.",
atelierCaption: "Here, every work begins with a gesture.",
atelierVideoTitle: "THE GESTURE IN MOTION",
/* EXHIBITIONS */

expositionsKicker: "EXHIBITIONS",

expositionsTitle: "Works in space",

expositionsText: "A selection of exhibitions and encounters where David-Romain Levasseur’s sculptures have taken their place in space.",

expositionsItems: [
  ["“And there was light”", "Centre Culturel Christiane Peugeot — Paris"],
  ["48th Salon du Vésinet", "Théâtre du Vésinet — Le Vésinet"],
  ["5th Nolay Contemporary Art Biennale", "Nolay"],
  ["74th Salon of the Groupement des Artistes du Beaujolais", "Villefranche-sur-Saône"],
  ["Guest of Honour — Salon Art et Couleurs", "Jassans-Riottier"],
  ["L’Estival des Arts et des Sens", "Participation in the exhibition"],
  ["Salon d’Automne — Champs-Élysées", "Paris — Under the patronage of Georges Wolinski"],
  ["Guest of Honour — 12th Biennale de La Palette", "Jassans-Riottier"],
  ["L’Art dans tous ses États", "Gleizé"],
  ["Art ALP", "Palais de Bondy — Lyon"],
  ["Courant d’Art", "Bron"],
  ["European Artistic Crafts Days", "Château de Fareins"],
  ["82nd Salon of the Groupement des Artistes Beaujolais", "Villefranche-sur-Saône — Presentation of “La religieuse”"],
  ["Sculpnature — Bourg-en-Bresse", "Sculpture exhibition in Bourg-en-Bresse"],
  ["National Artists’ Day — Upcoming", "2–4 October 2026 — David-Romain Levasseur Studio"]
],
presseKicker: "PRESS",
presseTitle: "Perspectives on the work",
presseText1: "Articles, publications and perspectives on the work of David-Romain Levasseur.",
presseText2: "A selection of publications devoted to the sculptures, exhibitions and the artist’s career.",

presseReportagesKicker: "PRESS & REPORTS",
/* NEW PRESS CARDS */

presseMetalFlashTitle: "David-Romain Levasseur in Métal Flash",
presseMetalFlashMedia: "MÉTAL FLASH",
presseMetalFlashDescription: "A presentation of David-Romain Levasseur’s stainless-steel sculpture practice and artistic career.",

pressePatrioteTitle: "The 81st Salon of the Groupement des Artistes Beaujolais",
pressePatrioteMedia: "LE PATRIOTE",
pressePatrioteDescription: "An article about the Groupement des Artistes Beaujolais Salon and the artists presented in the 2022 edition.",

presseSalonAutomneTitle: "Salon d’Automne — Champs-Élysées",
presseSalonAutomneMedia: "EXHIBITION POSTER",
presseSalonAutomneDescription: "Participation in the 2014 Salon d’Automne on the Champs-Élysées in Paris, under the patronage of Georges Wolinski.",
presseReportagesTitle: "In the press",

pressePublicationsKicker: "PUBLICATIONS & CATALOGUES",
pressePublicationsTitle: "Editions & selections",
presseCatalogueTitle: "ART ALP — Palais de Bondy, Lyon",
presseCatalogueMedia: "EXHIBITION CATALOGUE",
presseCatalogueDescription: "David-Romain Levasseur is featured in the catalogue with the sculpture « Le cœur léger ».",
presseCatalogueLink: "View the catalogue →",

presseParcoursKicker: "CAREER",
presseParcoursTitle: "Exhibitions & distinctions",
presseDate1: "20 NOVEMBER 2012",
presseArticleTitle1: "David-Romain Levasseur creates gigantic stainless-steel sculptures",
presseDescription1: "A portrait of David-Romain Levasseur and his monumental stainless-steel sculptures.",
presseLink1: "Read the article →",

presseDate2: "3 APRIL 2020",
presseArticleTitle2: "Stainless-steel sculptor creates « In fine confiné »",
presseDescription2: "A look back at the creation of « In fine confiné » and the different stages of its making.",
presseLink2: "Read the article →",

presseDate3: "27 MARCH 2023",
presseArticleTitle3: "A stainless-steel sculptor wants to turn his garden into an artists’ house",
presseDescription3: "A meeting around David-Romain Levasseur’s studio, artistic journey and work with stainless steel.",
presseLink3: "Read the article →",

presseDate4: "22 OCTOBER 2023",
presseArticleTitle4: "Forty artists at the Autumn Salon of the Beaujolais Artists’ Group",
presseDescription4: "« La religieuse », a stainless-steel sculpture by Romain Levasseur, is presented at the Salon and receives the City of Villefranche Prize.",
presseLink4: "View the publication →",
presseTimelineTitle1: "« And There Was Light »",
presseTimelineText1: "Christiane Peugeot Cultural Centre — Paris",

presseTimelineTitle2: "48th Salon du Vésinet",
presseTimelineText2: "Théâtre du Vésinet — Le Vésinet",

presseTimelineTitle3: "5th Nolay Contemporary Art Biennale",
presseTimelineText3: "Nolay",

presseTimelineTitle4: "Bernard Perrut Prize",
presseTimelineText4: "74th Salon of the Beaujolais Artists’ Group — Villefranche-sur-Saône",

presseTimelineTitle5: "Guest of Honour — Art et Couleurs Salon",
presseTimelineText5: "Jassans-Riottier",

presseTimelineTitle6: "Autumn Salon",
presseTimelineText6: "Champs-Élysées — Paris",

presseTimelineTitle7: "Guest of Honour — 12th La Palette Biennale",
presseTimelineText7: "Jassans-Riottier",

presseTimelineTitle8: "City of Villefranche Prize",
presseTimelineText8: "Villefranche-sur-Saône",

presseTimelineTitle9: "First Prize — Les Charmes de Lugny",
presseTimelineText9: "Lugny",

presseTimelineTitle10: "Élisabeth Lamure Prize",
presseTimelineText10: "Villefranche-sur-Saône",

presseTimelineTitle11: "Art in All Its Forms",
presseTimelineText11: "Gleizé",

presseTimelineTitle12: "Local Artistic Expression Prize",
presseTimelineText12: "Villefranche-sur-Saône",

presseTimelineTitle13: "Oratorical Poetic Art Trophy",

presseTimelineTitle14: "Art ALP",
presseTimelineText14: "Palais de Bondy — Lyon",

presseTimelineTitle15: "Courant d’Art",
presseTimelineText15: "Bron",

presseTimelineTitle16: "European Artistic Crafts Days",
presseTimelineText16: "Château de Fareins",

presseTimelineTitle17: "City of Villefranche Prize",
presseTimelineText17: "« La religieuse » — 82nd Salon of the Beaujolais Artists’ Group — Villefranche-sur-Saône",

presse2025BookTitle: "Publication of « L’Art comme Écho du Monde »",
presse2025BookText: "Publication of David-Romain Levasseur’s first novel.",

presseTimelineTitle18: "Artmajeur",
presseArtmajeurText: "Presentation of the works on the international contemporary art platform Artmajeur.",

presseTimelineTitle19: "Saatchi Art",
presseSaatchiText: "Presentation of the works on the international Saatchi Art platform.",

presseAkounTitle: "Akoun Art Market Rating Certification",
presseAkounText: "Art market rating certified by Akoun.",

presseAslTitle: "Arts-Sciences-Lettres Medal",
presseAslText: "Distinction awarded by the Arts-Sciences-Lettres Academic Society.",

presseJnaTitle: "National Artists’ Day",
presseJnaText: "Participation in the National Artists’ Day.",

presseTimelineTitle20: "Sculpnature — Bourg-en-Bresse",
presseSculpnatureText: "Sculpture exhibition in Bourg-en-Bresse.",

contactKicker: "CONTACT",
contactTitle: "Get in touch",
contactText: "For an exhibition, an acquisition, a monumental project, a collaboration or any request for information.",
contactLabelArtiste: "ARTIST",
contactLabelEmail: "EMAIL",
contactLabelTelephone: "PHONE",
contactLabelAtelier: "STUDIO",
contactAddress: "2603 Belleville Road<br>01090 Guéreins — France",
contactLabelReseaux: "SOCIAL MEDIA & PLATFORMS",
contactLabelProfessionnel: "PROFESSIONAL INFORMATION",
galleryDesignTitle: "GALLERY DESIGN",
galleryDesignText: "Art direction — David-Romain Levasseur<br>Photography — David-Romain Levasseur<br>Web design & development — David-Romain Levasseur<br>© 2026 David-Romain Levasseur — All rights reserved.",
contactOeuvreConcernee: "Artwork concerned"
},
  es: {
    allArtworksKicker: "COLECCIÓN",
allArtworksTitle: "Toda la colección",
allArtworksIntro: "Descubra el conjunto de esculturas de David-Romain Levasseur.",
allArtworksFilterAll: "Todas",
toutesOeuvres: "Colección",
    accueil: "Inicio",
    oeuvres: "Universos",
    retourCollection: "Volver a la colección",
voirFicheComplete: "Ver la ficha completa",
    artiste: "El Artista",
    demarche: "Enfoque",
    atelier: "Taller",
    expositions: "Exposiciones",
    presse: "Prensa",
    contact: "Contacto",

    galerieVirtuelle: "Galería virtual",
    sculpteur: "Escultor",
    entree: "Entrada",

    bienvenueKicker: "De la materia a la emoción",
    bienvenueTitre: "Bienvenido",
    bienvenueTexte: "Entre en un universo donde el acero inoxidable, el acero y la luz se convierten en presencia, símbolo y emoción.",
    passerSeuil: "Cruzar el umbral",

    vestibuleKicker: "La Galería",
    choisirUnivers: "Elija su universo",
    personnages: "Los Personajes",
    coeurs: "Los Corazones",
    symboliques: "Lo Simbólico",
    monumentales: "Las Monumentales",
    nature: "La Naturaleza símbolo",
    retourEntree: "Volver a la entrada",

    universKicker: "Universo",
    retourVestibule: "Volver a los universos",
    decouvrirOeuvres: "Descubrir las demás obras",

    oeuvreKicker: "Obra",
    retourUnivers: "Volver al universo",
    retourArriere: "Volver atrás",
    demandeInformation: "Solicitar información",
    poidsLabel: "Peso",
    anneeLabel: "Año",
    hauteurLabel: "H",
    largeurLabel: "An",
    profondeurLabel: "P",
     diametreLabel: "Ø",
     artistKicker: "EL ESCULTOR",
artistIntro: "La materia como lenguaje.<br>La escultura como fragmento de pensamiento.",
artistHeading: "El Artista",
artistText1: "Escultor desde hace casi treinta años, David-Romain Levasseur trabaja principalmente el acero inoxidable y el acero.",
artistText2: "Su trabajo nace de la materia, de la mano y de una investigación constante en torno al símbolo, lo vivo y la condición humana.",
 demarcheKicker: "ENFOQUE ARTÍSTICO",
demarcheTitle: "De la materia a la emoción",
demarcheText1: "La materia nunca es un fin en sí misma. Es el punto de partida de una idea, de un símbolo, de una pregunta o de una emoción.",
demarcheText2: "El acero inoxidable y el acero se convierten en fragmentos de pensamiento. Permiten hablar de lo vivo, del ser humano, de sus contradicciones, de sus fragilidades y de sus aspiraciones.",
demarcheText3: "Cada escultura nace del encuentro entre una idea y la materia, y después se construye directamente con las manos en el taller.",

gesteKicker: "EL GESTO",
gesteTitle: "La mano antes que la máquina",
gesteText1: "En mi taller no hay inteligencia artificial, ni impresora 3D, ni corte láser, ni control numérico. Solo un martillo, un yunque, un equipo de soldadura, un taladro y una amoladora.",
gesteText2: "Con estas pocas herramientas realizo esculturas, a veces monumentales, en las que cada curva, cada soldadura y cada detalle llevan la huella del gesto humano.",
gesteText3: "No busco demostrar lo que la tecnología puede hacer. Busco mostrar lo que la mano todavía es capaz de crear.",
gesteQuote: "La mano piensa antes que la máquina.",
gesteText4: "Cada escultura comienza con una materia virgen: una lámina, un tubo, una placa de acero o de acero inoxidable. Corto, doy forma, golpeo, sueldo y pulo. Poco a poco, la materia abandona su función original para convertirse en una presencia, un símbolo, un pensamiento.",
gesteEnding: "Todo parte de casi nada.<br>Y comienza una nueva aventura.",
atelierKicker: "EL TALLER",
atelierTitle: "Donde la materia toma forma",
atelierText1: "El taller es el lugar donde la idea se encuentra con la materia. Aquí, el acero y el acero inoxidable se cortan, se forman, se sueldan, se martillan y después se pulen hasta convertirse en escultura.",
atelierText2: "Cada obra conserva las huellas de su fabricación: las tensiones del metal, las soldaduras, los retoques y los gestos sucesivos que construyen poco a poco su presencia.",
atelierCaption: "Aquí, cada obra comienza con un gesto.",
atelierVideoTitle: "EL GESTO EN MOVIMIENTO",
/* EXPOSICIONES */

expositionsKicker: "EXPOSICIONES",

expositionsTitle: "Las obras en el espacio",

expositionsText: "Una selección de exposiciones y encuentros en los que las esculturas de David-Romain Levasseur han ocupado su lugar en el espacio.",

expositionsItems: [
  ["« Y se hizo la luz »", "Centre Culturel Christiane Peugeot — París"],
  ["48.º Salon du Vésinet", "Théâtre du Vésinet — Le Vésinet"],
  ["5.ª Bienal de Arte Contemporáneo de Nolay", "Nolay"],
  ["74.º Salón del Groupement des Artistes du Beaujolais", "Villefranche-sur-Saône"],
  ["Invitado de honor — Salon Art et Couleurs", "Jassans-Riottier"],
  ["L’Estival des Arts et des Sens", "Participación en la exposición"],
  ["Salon d’Automne — Campos Elíseos", "París — Bajo el patrocinio de Georges Wolinski"],
  ["Invitado de honor — 12.ª Bienal de La Palette", "Jassans-Riottier"],
  ["L’Art dans tous ses États", "Gleizé"],
  ["Art ALP", "Palais de Bondy — Lyon"],
  ["Courant d’Art", "Bron"],
  ["Jornadas Europeas de los Oficios Artísticos", "Château de Fareins"],
  ["82.º Salón del Groupement des Artistes Beaujolais", "Villefranche-sur-Saône — Presentación de « La religieuse »"],
  ["Sculpnature — Bourg-en-Bresse", "Exposición de esculturas en Bourg-en-Bresse"],
  ["Jornada Nacional de los Artistas — Próximamente", "2–4 de octubre de 2026 — Taller David-Romain Levasseur"]
],
presseKicker: "PRENSA",
presseTitle: "Miradas sobre la obra",
presseText1: "Artículos, publicaciones y miradas sobre la obra de David-Romain Levasseur.",
presseText2: "Una selección de publicaciones dedicadas a las esculturas, las exposiciones y la trayectoria del artista.",

presseReportagesKicker: "PRENSA Y REPORTAJES",
/* NUEVAS TARJETAS DE PRENSA */

presseMetalFlashTitle: "David-Romain Levasseur en Métal Flash",
presseMetalFlashMedia: "MÉTAL FLASH",
presseMetalFlashDescription: "Presentación del trabajo escultórico en acero inoxidable y de la trayectoria de David-Romain Levasseur.",

pressePatrioteTitle: "81.ª edición del Salón del Groupement des Artistes Beaujolais",
pressePatrioteMedia: "LE PATRIOTE",
pressePatrioteDescription: "Artículo dedicado al Salón del Groupement des Artistes Beaujolais y a los artistas presentados en la edición de 2022.",

presseSalonAutomneTitle: "Salon d’Automne — Campos Elíseos",
presseSalonAutomneMedia: "CARTEL DE EXPOSICIÓN",
presseSalonAutomneDescription: "Participación en el Salon d’Automne 2014 en los Campos Elíseos de París, bajo el patrocinio de Georges Wolinski.",
presseReportagesTitle: "En la prensa",

pressePublicationsKicker: "PUBLICACIONES Y CATÁLOGOS",
pressePublicationsTitle: "Ediciones y selecciones",
presseCatalogueTitle: "ART ALP — Palais de Bondy, Lyon",
presseCatalogueMedia: "CATÁLOGO DE EXPOSICIÓN",
presseCatalogueDescription: "David-Romain Levasseur aparece en el catálogo con la escultura « Le cœur léger ».",
presseCatalogueLink: "Ver el catálogo →",

presseParcoursKicker: "TRAYECTORIA",
presseParcoursTitle: "Exposiciones y distinciones",
presseDate1: "20 NOVIEMBRE 2012",
presseArticleTitle1: "David-Romain Levasseur crea gigantescas esculturas de acero inoxidable",
presseDescription1: "Retrato dedicado al trabajo de David-Romain Levasseur y a sus esculturas monumentales de acero inoxidable.",
presseLink1: "Leer el artículo →",

presseDate2: "3 ABRIL 2020",
presseArticleTitle2: "Escultor de acero inoxidable, crea « In fine confiné »",
presseDescription2: "Una mirada al nacimiento de « In fine confiné » y a las diferentes etapas de su creación.",
presseLink2: "Leer el artículo →",

presseDate3: "27 MARZO 2023",
presseArticleTitle3: "Un escultor experto en acero inoxidable quiere convertir su jardín en una casa de artistas",
presseDescription3: "Encuentro en torno al taller, la trayectoria y el trabajo en acero inoxidable de David-Romain Levasseur.",
presseLink3: "Leer el artículo →",

presseDate4: "22 OCTUBRE 2023",
presseArticleTitle4: "Cuarenta artistas en el Salón de Otoño del Grupo de Artistas del Beaujolais",
presseDescription4: "« La religieuse », escultura de acero inoxidable de Romain Levasseur, se presenta entre las obras del Salón y recibe el Premio de la Ciudad de Villefranche.",
presseLink4: "Ver la publicación →",
presseTimelineTitle1: "« Y se hizo la luz »",
presseTimelineText1: "Centro Cultural Christiane Peugeot — París",

presseTimelineTitle2: "48.º Salón de Le Vésinet",
presseTimelineText2: "Théâtre du Vésinet — Le Vésinet",

presseTimelineTitle3: "5.ª Bienal de Arte Contemporáneo de Nolay",
presseTimelineText3: "Nolay",

presseTimelineTitle4: "Premio Bernard Perrut",
presseTimelineText4: "74.º Salón del Grupo de Artistas del Beaujolais — Villefranche-sur-Saône",

presseTimelineTitle5: "Invitado de honor — Salón Art et Couleurs",
presseTimelineText5: "Jassans-Riottier",

presseTimelineTitle6: "Salón de Otoño",
presseTimelineText6: "Champs-Élysées — París",

presseTimelineTitle7: "Invitado de honor — 12.ª Bienal de La Palette",
presseTimelineText7: "Jassans-Riottier",

presseTimelineTitle8: "Premio de la Ciudad de Villefranche",
presseTimelineText8: "Villefranche-sur-Saône",

presseTimelineTitle9: "Primer Premio de Les Charmes de Lugny",
presseTimelineText9: "Lugny",

presseTimelineTitle10: "Premio Élisabeth Lamure",
presseTimelineText10: "Villefranche-sur-Saône",

presseTimelineTitle11: "El arte en todas sus formas",
presseTimelineText11: "Gleizé",

presseTimelineTitle12: "Premio de Expresión Artística Local",
presseTimelineText12: "Villefranche-sur-Saône",

presseTimelineTitle13: "Trofeo de Arte Poético Oratorio",

presseTimelineTitle14: "Art ALP",
presseTimelineText14: "Palais de Bondy — Lyon",

presseTimelineTitle15: "Courant d’Art",
presseTimelineText15: "Bron",

presseTimelineTitle16: "Jornadas Europeas de los Oficios Artísticos",
presseTimelineText16: "Château de Fareins",

presseTimelineTitle17: "Premio de la Ciudad de Villefranche",
presseTimelineText17: "« La religieuse » — 82.º Salón del Grupo de Artistas del Beaujolais — Villefranche-sur-Saône",

presse2025BookTitle: "Publicación de « L’Art comme Écho du Monde »",
presse2025BookText: "Publicación de la primera novela de David-Romain Levasseur.",

presseTimelineTitle18: "Artmajeur",
presseArtmajeurText: "Presentación de las obras en la plataforma internacional de arte contemporáneo Artmajeur.",

presseTimelineTitle19: "Saatchi Art",
presseSaatchiText: "Presentación de las obras en la plataforma internacional Saatchi Art.",

presseAkounTitle: "Certificación de cotización artística Akoun",
presseAkounText: "Cotización artística certificada por Akoun.",

presseAslTitle: "Medalla Arts-Sciences-Lettres",
presseAslText: "Distinción otorgada por la Sociedad Académica Arts-Sciences-Lettres.",

presseJnaTitle: "Jornada Nacional de los Artistas",
presseJnaText: "Participación en la Jornada Nacional de los Artistas.",

presseTimelineTitle20: "Sculpnature — Bourg-en-Bresse",
presseSculpnatureText: "Exposición de esculturas en Bourg-en-Bresse.",

contactKicker: "CONTACTO",
contactTitle: "Ponerse en contacto",
contactText: "Para una exposición, una adquisición, un proyecto monumental, una colaboración o cualquier solicitud de información.",
contactLabelArtiste: "ARTISTA",
contactLabelEmail: "EMAIL",
contactLabelTelephone: "TELÉFONO",
contactLabelAtelier: "TALLER",
contactAddress: "2603, carretera de Belleville<br>01090 Guéreins — Francia",
contactLabelReseaux: "REDES SOCIALES Y PLATAFORMAS",
contactLabelProfessionnel: "INFORMACIÓN PROFESIONAL",
galleryDesignTitle: "CONCEPCIÓN DE LA GALERÍA",
galleryDesignText: "Dirección artística — David-Romain Levasseur<br>Fotografías — David-Romain Levasseur<br>Diseño y desarrollo web — David-Romain Levasseur<br>© 2026 David-Romain Levasseur — Todos los derechos reservados.",
contactOeuvreConcernee: "Obra consultada"
},

  zh: {
    allArtworksKicker: "作品集",
allArtworksTitle: "完整作品集",
allArtworksIntro: "探索 David-Romain Levasseur 的全部雕塑作品。",
allArtworksFilterAll: "全部",
toutesOeuvres: "作品集",
    accueil: "首页",
    oeuvres: "艺术世界",
    retourCollection: "返回作品集",
voirFicheComplete: "查看完整作品信息",
    artiste: "艺术家",
    demarche: "艺术理念",
    atelier: "工作室",
    expositions: "展览",
    presse: "媒体",
    contact: "联系",

    galerieVirtuelle: "虚拟画廊",
    sculpteur: "雕塑家",
    entree: "进入",

    bienvenueKicker: "从材质到情感",
    bienvenueTitre: "欢迎",
    bienvenueTexte: "走进一个不锈钢、钢铁与光线化为存在、象征与情感的世界。",
    passerSeuil: "跨越门槛",

    vestibuleKicker: "画廊",
    choisirUnivers: "选择您的艺术世界",
    personnages: "人物",
    coeurs: "心",
    symboliques: "象征",
    monumentales: "大型雕塑",
    nature: "自然与象征",
    retourEntree: "返回入口",

    universKicker: "艺术世界",
    retourVestibule: "返回艺术世界",
    decouvrirOeuvres: "探索其他作品",

    oeuvreKicker: "作品",
    retourUnivers: "返回艺术世界",
    retourArriere: "返回",
    demandeInformation: "咨询作品",
    poidsLabel: "重量",
    anneeLabel: "年份",
    hauteurLabel: "高",
    largeurLabel: "宽",
    profondeurLabel: "深",
    diametreLabel: "Ø",
    artistKicker: "雕塑家",
artistIntro: "让材质成为语言。<br>让雕塑成为思想的片段。",
artistHeading: "艺术家",
artistText1: "David-Romain Levasseur 从事雕塑创作近三十年，主要使用不锈钢与钢材。",
artistText2: "他的创作源于材质、手工，以及对符号、生命与人类境况的持续探索。",
 demarcheKicker: "艺术创作理念",
demarcheTitle: "从材质到情感",
demarcheText1: "材质从来不是终点。它是一种思想、一个象征、一次追问或一种情感的起点。",
demarcheText2: "不锈钢与钢材成为思想的片段。通过它们，我探索生命、人类，以及人的矛盾、脆弱与追求。",
demarcheText3: "每一件雕塑都诞生于思想与材质的相遇，并在工作室中通过双手直接塑造成形。",

gesteKicker: "手的痕迹",
gesteTitle: "双手先于机器",
gesteText1: "在我的工作室里，没有人工智能，没有3D打印机，没有激光切割，也没有数控设备。只有锤子、铁砧、焊机、电钻和角磨机。",
gesteText2: "仅凭这些工具，我创作雕塑，有时甚至是大型作品。每一道曲线、每一处焊缝和每一个细节，都保留着手工创作的痕迹。",
gesteText3: "我并不想展示科技能够做到什么。我想展示的是，人的双手至今仍能够创造什么。",
gesteQuote: "双手先于机器思考。",
gesteText4: "每一件雕塑都始于未经塑造的材料：一张金属板、一根管材、一块钢板或不锈钢板。我切割、塑形、锤击、焊接、抛光。渐渐地，材质脱离原本的功能，成为一种存在、一个象征、一种思想。",
gesteEnding: "一切都从近乎一无所有开始。<br>一段新的旅程由此展开。" ,
atelierKicker: "工作室",
atelierTitle: "材质成形之地",
atelierText1: "工作室是思想与材质相遇的地方。在这里，钢材与不锈钢经过切割、塑形、焊接、锤打和抛光，最终成为雕塑。",
atelierText2: "每一件作品都保留着创作过程的痕迹：金属的张力、焊缝、反复修整，以及一步步赋予作品生命与存在感的手工动作。",
atelierCaption: "在这里，每一件作品都始于一个手工动作。",
atelierVideoTitle: "创作动作",
/* 展览 */

expositionsKicker: "展览",
expositionsTitle: "空间中的作品",
expositionsText: "精选 David-Romain Levasseur 雕塑作品曾参与的展览与艺术活动，展现作品与空间之间的关系。",

expositionsItems: [
  ["《于是有了光》", "Christiane Peugeot 文化中心 — 巴黎"],
  ["第48届勒韦西内艺术沙龙", "勒韦西内剧院 — Le Vésinet"],
  ["第5届诺莱当代艺术双年展", "Nolay"],
  ["第74届博若莱艺术家协会沙龙", "Villefranche-sur-Saône"],
  ["荣誉嘉宾 — Art et Couleurs 艺术沙龙", "Jassans-Riottier"],
  ["L’Estival des Arts et des Sens", "参展"],
  ["秋季沙龙 — 香榭丽舍大街", "巴黎 — Georges Wolinski 担任赞助人"],
  ["荣誉嘉宾 — 第12届 La Palette 双年展", "Jassans-Riottier"],
  ["L’Art dans tous ses États", "Gleizé"],
  ["Art ALP", "邦迪宫 — 里昂"],
  ["Courant d’Art", "Bron"],
  ["欧洲艺术与工艺日", "Fareins 城堡"],
  ["第82届博若莱艺术家协会沙龙", "Villefranche-sur-Saône — 展出《La religieuse》"],
  ["Sculpnature — Bourg-en-Bresse", "Bourg-en-Bresse 雕塑展"],
  ["法国全国艺术家日 — 即将举行", "2026年10月2日至4日 — David-Romain Levasseur 工作室"]
],
presseKicker: "媒体",
presseTitle: "作品视角",
presseText1: "关于 David-Romain Levasseur 艺术创作的文章、出版物与评论。",
presseText2: "精选有关其雕塑作品、展览及艺术生涯的出版内容。",

presseReportagesKicker: "媒体与报道",
/* 新增新闻卡片 */

presseMetalFlashTitle: "David-Romain Levasseur 登上《Métal Flash》",
presseMetalFlashMedia: "MÉTAL FLASH",
presseMetalFlashDescription: "介绍 David-Romain Levasseur 的不锈钢雕塑创作及其艺术历程。",

pressePatrioteTitle: "博若莱艺术家协会沙龙第81届",
pressePatrioteMedia: "LE PATRIOTE",
pressePatrioteDescription: "介绍博若莱艺术家协会沙龙及2022届参展艺术家的文章。",

presseSalonAutomneTitle: "秋季沙龙 — 香榭丽舍大街",
presseSalonAutomneMedia: "展览海报",
presseSalonAutomneDescription: "参加2014年巴黎香榭丽舍大街秋季沙龙，活动由 Georges Wolinski 担任赞助人。",
presseReportagesTitle: "媒体报道",

pressePublicationsKicker: "出版物与图录",
pressePublicationsTitle: "出版与精选",
presseCatalogueTitle: "ART ALP — 里昂邦迪宫",
presseCatalogueMedia: "展览目录",
presseCatalogueDescription: "David-Romain Levasseur 及其雕塑《Le cœur léger》收录于该展览目录中。",
presseCatalogueLink: "查看目录 →",

presseParcoursKicker: "艺术历程",
presseParcoursTitle: "展览与荣誉",
presseDate1: "2012年11月20日",
presseArticleTitle1: "David-Romain Levasseur 创作巨型不锈钢雕塑",
presseDescription1: "介绍 David-Romain Levasseur 的艺术创作及其大型不锈钢雕塑。",
presseLink1: "阅读文章 →",

presseDate2: "2020年4月3日",
presseArticleTitle2: "不锈钢雕塑家创作《In fine confiné》",
presseDescription2: "回顾《In fine confiné》的诞生以及作品制作的不同阶段。",
presseLink2: "阅读文章 →",

presseDate3: "2023年3月27日",
presseArticleTitle3: "一位不锈钢雕塑家希望将自己的花园打造成艺术家之家",
presseDescription3: "围绕 David-Romain Levasseur 的工作室、艺术历程以及不锈钢创作展开的访谈。",
presseLink3: "阅读文章 →",

presseDate4: "2023年10月22日",
presseArticleTitle4: "四十位艺术家参加博若莱艺术家协会秋季沙龙",
presseDescription4: "Romain Levasseur 的不锈钢雕塑《La religieuse》在沙龙展出，并获得维尔弗朗什市奖。",
presseLink4: "查看报道 →",
presseTimelineTitle1: "《于是有了光》",
presseTimelineText1: "Christiane Peugeot 文化中心 — 巴黎",

presseTimelineTitle2: "第48届勒韦西内艺术沙龙",
presseTimelineText2: "勒韦西内剧院 — Le Vésinet",

presseTimelineTitle3: "第五届诺莱当代艺术双年展",
presseTimelineText3: "Nolay",

presseTimelineTitle4: "Bernard Perrut 奖",
presseTimelineText4: "第74届博若莱艺术家协会沙龙 — Villefranche-sur-Saône",

presseTimelineTitle5: "荣誉嘉宾 — Art et Couleurs 艺术沙龙",
presseTimelineText5: "Jassans-Riottier",

presseTimelineTitle6: "秋季沙龙",
presseTimelineText6: "香榭丽舍大街 — 巴黎",

presseTimelineTitle7: "荣誉嘉宾 — 第12届 La Palette 双年展",
presseTimelineText7: "Jassans-Riottier",

presseTimelineTitle8: "维尔弗朗什市奖",
presseTimelineText8: "Villefranche-sur-Saône",

presseTimelineTitle9: "Les Charmes de Lugny 一等奖",
presseTimelineText9: "Lugny",

presseTimelineTitle10: "Élisabeth Lamure 奖",
presseTimelineText10: "Villefranche-sur-Saône",

presseTimelineTitle11: "艺术的各种形态",
presseTimelineText11: "Gleizé",

presseTimelineTitle12: "本地艺术表现奖",
presseTimelineText12: "Villefranche-sur-Saône",

presseTimelineTitle13: "诗歌朗诵艺术奖杯",

presseTimelineTitle14: "Art ALP",
presseTimelineText14: "Palais de Bondy — 里昂",

presseTimelineTitle15: "Courant d’Art",
presseTimelineText15: "Bron",

presseTimelineTitle16: "欧洲艺术工艺日",
presseTimelineText16: "Château de Fareins",

presseTimelineTitle17: "维尔弗朗什市奖",
presseTimelineText17: "《La religieuse》— 第82届博若莱艺术家协会沙龙 — Villefranche-sur-Saône",

presse2025BookTitle: "《艺术，如世界的回声》出版",
presse2025BookText: "David-Romain Levasseur 的第一部小说出版。",

presseTimelineTitle18: "Artmajeur",
presseArtmajeurText: "作品在国际当代艺术平台 Artmajeur 上展出。",

presseTimelineTitle19: "Saatchi Art",
presseSaatchiText: "作品在国际艺术平台 Saatchi Art 上展出。",

presseAkounTitle: "Akoun 艺术市场估值认证",
presseAkounText: "获得 Akoun 艺术市场估值认证。",

presseAslTitle: "艺术、科学与文学奖章",
presseAslText: "由艺术、科学与文学学术协会授予的荣誉。",

presseJnaTitle: "全国艺术家日",
presseJnaText: "参加全国艺术家日活动。",

presseTimelineTitle20: "Sculpnature — 布雷斯地区布尔格",
presseSculpnatureText: "在布雷斯地区布尔格举办雕塑展。",

contactKicker: "联系",
contactTitle: "取得联系",
contactText: "如需洽谈展览、作品收藏、大型艺术项目、合作或任何相关信息，欢迎与我联系。",
contactLabelArtiste: "艺术家",
contactLabelEmail: "电子邮箱",
contactLabelTelephone: "电话",
contactLabelAtelier: "工作室",
contactAddress: "Belleville 路 2603 号<br>01090 Guéreins — 法国",
contactLabelReseaux: "社交媒体与平台",
contactLabelProfessionnel: "专业信息",
galleryDesignTitle: "画廊设计",
galleryDesignText: "艺术指导 — David-Romain Levasseur<br>摄影 — David-Romain Levasseur<br>网站设计与开发 — David-Romain Levasseur的协助下完成<br>© 2026 David-Romain Levasseur — 保留所有权利。",
contactOeuvreConcernee: "相关作品"
},

  ja: {
    allArtworksKicker: "コレクション",
allArtworksTitle: "全コレクション",
allArtworksIntro: "David-Romain Levasseurの彫刻作品をすべてご覧いただけます。",
allArtworksFilterAll: "すべて",
toutesOeuvres: "コレクション",
    accueil: "ホーム",
    oeuvres: "世界",
    retourCollection: "コレクションに戻る",
voirFicheComplete: "作品詳細を見る",
    artiste: "アーティスト",
    demarche: "制作理念",
    atelier: "アトリエ",
    expositions: "展覧会",
    presse: "プレス",
    contact: "お問い合わせ",

    galerieVirtuelle: "バーチャルギャラリー",
    sculpteur: "彫刻家",
    entree: "入る",

    bienvenueKicker: "素材から感情へ",
    bienvenueTitre: "ようこそ",
    bienvenueTexte: "ステンレス、鋼、そして光が、存在、象徴、感情へと変わる世界へ。",
    passerSeuil: "扉の向こうへ",

    vestibuleKicker: "ギャラリー",
    choisirUnivers: "世界をお選びください",
    personnages: "人物",
    coeurs: "心",
    symboliques: "象徴",
    monumentales: "大型作品",
    nature: "自然と象徴",
    retourEntree: "入口へ戻る",

    universKicker: "世界",
    retourVestibule: "世界一覧に戻る",
    decouvrirOeuvres: "他の作品を見る",

    oeuvreKicker: "作品",
    retourUnivers: "この世界へ戻る",
    retourArriere: "戻る",
    demandeInformation: "作品について問い合わせる",
    poidsLabel: "重量",
    anneeLabel: "制作年",
    hauteurLabel: "高",
    largeurLabel: "幅",
    profondeurLabel: "奥行",
    diametreLabel: "Ø",
    artistKicker: "彫刻家",
artistIntro: "素材を言葉として。<br>彫刻を思考の断片として。",
artistHeading: "アーティスト",
artistText1: "David-Romain Levasseur は約30年にわたり彫刻を制作し、主にステンレスと鋼を用いています。",
artistText2: "その作品は素材と手仕事から生まれ、象徴、生命、人間のあり方をめぐる継続的な探求によって形づくられています。",
 demarcheKicker: "芸術的アプローチ",
demarcheTitle: "素材から感情へ",
demarcheText1: "素材は決して目的そのものではありません。それは、ひとつの考え、象徴、問い、あるいは感情の出発点です。",
demarcheText2: "ステンレスと鋼は、思考の断片となります。それらを通して、生命、人間、その矛盾、脆さ、そして願いを表現します。",
demarcheText3: "それぞれの彫刻は、ひとつの考えと素材との出会いから生まれ、アトリエで手によって直接形づくられていきます。",

gesteKicker: "手の動き",
gesteTitle: "機械より先に手がある",
gesteText1: "私のアトリエには、人工知能も、3Dプリンターも、レーザー切断機も、CNC工作機械もありません。あるのは、ハンマー、金床、溶接機、ドリル、そしてグラインダーだけです。",
gesteText2: "これらのわずかな道具を使い、ときには巨大な彫刻も制作します。そこでは、あらゆる曲線、溶接、細部に、人の手の痕跡が刻まれています。",
gesteText3: "私は、テクノロジーに何ができるかを示したいのではありません。人の手が今なお何を創り出せるのかを示したいのです。",
gesteQuote: "手は機械より先に考える。",
gesteText4: "すべての彫刻は、まだ何にもなっていない素材から始まります。一枚の板、一​​本の管、鋼やステンレスのプレート。私は切り、形づくり、叩き、溶接し、磨きます。少しずつ素材は本来の役割を離れ、ひとつの存在、象徴、思考へと変わっていきます。",
gesteEnding: "すべては、ほとんど何もないところから始まる。<br>そして、新たな冒険が始まる。",
atelierKicker: "アトリエ",
atelierTitle: "素材が形になる場所",
atelierText1: "アトリエは、アイデアと素材が出会う場所です。ここで鋼やステンレスは切断され、形づくられ、溶接され、叩かれ、磨かれながら、やがて彫刻へと姿を変えていきます。",
atelierText2: "それぞれの作品には、制作の痕跡が残されています。金属の緊張、溶接の跡、修正の積み重ね、そして作品に少しずつ存在感を与えていく手の動きです。",
atelierCaption: "ここでは、すべての作品がひとつの手の動きから始まります。",
atelierVideoTitle: "動きの中の手仕事",
expositionsKicker: "展覧会",
expositionsTitle: "空間の中の作品",
expositionsText: "David-Romain Levasseur の彫刻が実際の空間に展示された展覧会や芸術イベントの一部をご紹介します。",

expositionsItems: [
  ["「そして光が生まれた」", "Christiane Peugeot 文化センター — パリ"],
  ["第48回 Salon du Vésinet", "Théâtre du Vésinet — Le Vésinet"],
  ["第5回ノレ現代美術ビエンナーレ", "Nolay"],
  ["第74回 Groupement des Artistes du Beaujolais サロン", "Villefranche-sur-Saône"],
  ["招待名誉作家 — Salon Art et Couleurs", "Jassans-Riottier"],
  ["L’Estival des Arts et des Sens", "展覧会参加"],
  ["Salon d’Automne — シャンゼリゼ", "パリ — Georges Wolinski 後援"],
  ["招待名誉作家 — 第12回 La Palette ビエンナーレ", "Jassans-Riottier"],
  ["L’Art dans tous ses États", "Gleizé"],
  ["Art ALP", "Palais de Bondy — リヨン"],
  ["Courant d’Art", "Bron"],
  ["ヨーロッパ芸術工芸の日", "Château de Fareins"],
  ["第82回 Groupement des Artistes Beaujolais サロン", "Villefranche-sur-Saône — 「La religieuse」を展示"],
  ["Sculpnature — Bourg-en-Bresse", "Bourg-en-Bresse 彫刻展"],
  ["全国アーティストデー — 開催予定", "2026年10月2日〜4日 — David-Romain Levasseur アトリエ"]
],
presseKicker: "プレス",
presseTitle: "作品へのまなざし",
presseText1: "David-Romain Levasseur の作品について紹介する記事、出版物、さまざまな視点。",
presseText2: "彫刻作品、展覧会、そしてアーティストとしての歩みに関する出版物を厳選して紹介します。",

presseReportagesKicker: "プレス＆レポート",
/* 新しいプレスカード */

presseMetalFlashTitle: "Métal Flash に掲載された David-Romain Levasseur",
presseMetalFlashMedia: "MÉTAL FLASH",
presseMetalFlashDescription: "David-Romain Levasseur のステンレス彫刻の制作と芸術活動を紹介。",

pressePatrioteTitle: "Groupement des Artistes du Beaujolais サロン第81回展",
pressePatrioteMedia: "LE PATRIOTE",
pressePatrioteDescription: "2022年の Groupement des Artistes du Beaujolais サロンと出展作家を紹介する記事。",

presseSalonAutomneTitle: "Salon d’Automne — シャンゼリゼ",
presseSalonAutomneMedia: "展覧会ポスター",
presseSalonAutomneDescription: "Georges Wolinski の後援のもと、パリのシャンゼリゼで開催された2014年 Salon d’Automne に参加。",
presseReportagesTitle: "メディア掲載",

pressePublicationsKicker: "出版物＆カタログ",
pressePublicationsTitle: "出版物とセレクション",
presseCatalogueTitle: "ART ALP — リヨン、パレ・ド・ボンディ",
presseCatalogueMedia: "展覧会カタログ",
presseCatalogueDescription: "David-Romain Levasseurは、彫刻作品「Le cœur léger」とともに展覧会カタログに掲載されています。",
presseCatalogueLink: "カタログを見る →",

presseParcoursKicker: "活動歴",
presseParcoursTitle: "展覧会＆受賞歴",
presseDate1: "2012年11月20日",
presseArticleTitle1: "David-Romain Levasseur、巨大なステンレス彫刻を制作",
presseDescription1: "David-Romain Levasseurの制作活動と、巨大なステンレス彫刻を紹介する記事。",
presseLink1: "記事を読む →",

presseDate2: "2020年4月3日",
presseArticleTitle2: "ステンレス彫刻家、《In fine confiné》を制作",
presseDescription2: "《In fine confiné》の誕生と、その制作工程を振り返る記事。",
presseLink2: "記事を読む →",

presseDate3: "2023年3月27日",
presseArticleTitle3: "ステンレス彫刻家、自宅の庭をアーティストのための場所へ",
presseDescription3: "David-Romain Levasseurのアトリエ、歩み、ステンレスによる制作について紹介する記事。",
presseLink3: "記事を読む →",

presseDate4: "2023年10月22日",
presseArticleTitle4: "ボジョレー芸術家協会の秋季サロンに40名のアーティスト",
presseDescription4: "Romain Levasseurのステンレス彫刻《La religieuse》がサロンに出展され、ヴィルフランシュ市賞を受賞。",
presseLink4: "掲載記事を見る →",
presseTimelineTitle1: "「そして光があった」",
presseTimelineText1: "Christiane Peugeot文化センター — パリ",

presseTimelineTitle2: "第48回ル・ヴェジネ・サロン",
presseTimelineText2: "ル・ヴェジネ劇場 — Le Vésinet",

presseTimelineTitle3: "第5回ノレ現代美術ビエンナーレ",
presseTimelineText3: "Nolay",

presseTimelineTitle4: "Bernard Perrut賞",
presseTimelineText4: "第74回ボジョレー芸術家協会サロン — Villefranche-sur-Saône",

presseTimelineTitle5: "招待名誉作家 — Salon Art et Couleurs",
presseTimelineText5: "Jassans-Riottier",

presseTimelineTitle6: "秋季サロン",
presseTimelineText6: "シャンゼリゼ通り — パリ",

presseTimelineTitle7: "招待名誉作家 — 第12回La Paletteビエンナーレ",
presseTimelineText7: "Jassans-Riottier",

presseTimelineTitle8: "ヴィルフランシュ市賞",
presseTimelineText8: "Villefranche-sur-Saône",

presseTimelineTitle9: "Les Charmes de Lugny 第一賞",
presseTimelineText9: "Lugny",

presseTimelineTitle10: "Élisabeth Lamure賞",
presseTimelineText10: "Villefranche-sur-Saône",

presseTimelineTitle11: "あらゆる形の芸術",
presseTimelineText11: "Gleizé",

presseTimelineTitle12: "地域芸術表現賞",
presseTimelineText12: "Villefranche-sur-Saône",

presseTimelineTitle13: "詩的朗誦芸術トロフィー",

presseTimelineTitle14: "Art ALP",
presseTimelineText14: "Palais de Bondy — リヨン",

presseTimelineTitle15: "Courant d’Art",
presseTimelineText15: "Bron",

presseTimelineTitle16: "ヨーロッパ芸術工芸の日",
presseTimelineText16: "Château de Fareins",

presseTimelineTitle17: "ヴィルフランシュ市賞",
presseTimelineText17: "「La religieuse」— 第82回ボジョレー芸術家協会サロン — Villefranche-sur-Saône",

presse2025BookTitle: "『L’Art comme Écho du Monde』出版",
presse2025BookText: "David-Romain Levasseurの初の小説を出版。",

presseTimelineTitle18: "Artmajeur",
presseArtmajeurText: "国際現代アートプラットフォームArtmajeurに作品を掲載。",

presseTimelineTitle19: "Saatchi Art",
presseSaatchiText: "国際アートプラットフォームSaatchi Artに作品を掲載。",

presseAkounTitle: "Akoun芸術市場評価認定",
presseAkounText: "Akounによる芸術市場評価の認定。",

presseAslTitle: "芸術・科学・文学メダル",
presseAslText: "芸術・科学・文学学術協会より授与された栄誉。",

presseJnaTitle: "全国芸術家の日",
presseJnaText: "全国芸術家の日に参加。",

presseTimelineTitle20: "Sculpnature — ブール＝カン＝ブレス",
presseSculpnatureText: "ブール＝カン＝ブレスでの彫刻展。",

contactKicker: "お問い合わせ",
contactTitle: "お問い合わせ",
contactText: "展覧会、作品の購入、モニュメンタル・プロジェクト、コラボレーション、その他のお問い合わせはこちらから。",
contactLabelArtiste: "アーティスト",
contactLabelEmail: "メール",
contactLabelTelephone: "電話",
contactLabelAtelier: "アトリエ",
contactAddress: "2603 route de Belleville<br>01090 Guéreins — フランス",
contactLabelReseaux: "SNS・プラットフォーム",
contactLabelProfessionnel: "プロフェッショナル情報",
galleryDesignTitle: "ギャラリーの設計",
galleryDesignText: "アートディレクション — David-Romain Levasseur<br>写真 — David-Romain Levasseur<br>ウェブデザイン＆開発 — David-Romain Levasseurの支援を受けて制作<br>© 2026 David-Romain Levasseur — 無断転載を禁じます。",
contactOeuvreConcernee: "お問い合わせ作品"
},

  pl: {
    allArtworksKicker: "KOLEKCJA",
allArtworksTitle: "Cała kolekcja",
allArtworksIntro: "Odkryj wszystkie rzeźby Davida-Romaina Levasseura.",
allArtworksFilterAll: "Wszystkie",
toutesOeuvres: "Kolekcja",
    accueil: "Strona główna",
    oeuvres: "Światy",
    retourCollection: "Powrót do kolekcji",
voirFicheComplete: "Zobacz pełną kartę dzieła",
    artiste: "Artysta",
    demarche: "Podejście",
    atelier: "Pracownia",
    expositions: "Wystawy",
    presse: "Prasa",
    contact: "Kontakt",

    galerieVirtuelle: "Galeria wirtualna",
    sculpteur: "Rzeźbiarz",
    entree: "Wejście",

    bienvenueKicker: "Od materii do emocji",
    bienvenueTitre: "Witamy",
    bienvenueTexte: "Wejdź do świata, w którym stal nierdzewna, stal i światło stają się obecnością, symbolem i emocją.",
    passerSeuil: "Przekrocz próg",

    vestibuleKicker: "Galeria",
    choisirUnivers: "Wybierz swój świat",
    personnages: "Postacie",
    coeurs: "Serca",
    symboliques: "Symboliczne",
    monumentales: "Monumentalne",
    nature: "Natura i symbol",
    retourEntree: "Powrót do wejścia",

    universKicker: "Świat",
    retourVestibule: "Powrót do światów",
    decouvrirOeuvres: "Odkryj pozostałe dzieła",

    oeuvreKicker: "Dzieło",
    retourUnivers: "Powrót do świata",
    retourArriere: "Wstecz",
    demandeInformation: "Zapytaj o dzieło",
    poidsLabel: "Waga",
    anneeLabel: "Rok",
    hauteurLabel: "W",
    largeurLabel: "S",
    profondeurLabel: "G",
    diametreLabel: "Ø",
    artistKicker: "RZEŹBIARZ",
artistIntro: "Materia jako język.<br>Rzeźba jako fragment myśli.",
artistHeading: "Artysta",
artistText1: "David-Romain Levasseur jest rzeźbiarzem od blisko trzydziestu lat i pracuje głównie ze stalą nierdzewną oraz stalą.",
artistText2: "Jego twórczość rodzi się z materii, pracy dłoni i nieustannych poszukiwań wokół symbolu, życia i kondycji człowieka.",
 demarcheKicker: "PODEJŚCIE ARTYSTYCZNE",
demarcheTitle: "Od materii do emocji",
demarcheText1: "Materia nigdy nie jest celem samym w sobie. Jest punktem wyjścia dla idei, symbolu, pytania lub emocji.",
demarcheText2: "Stal nierdzewna i stal stają się fragmentami myśli. Pozwalają mówić o życiu, człowieku, jego sprzecznościach, kruchości i aspiracjach.",
demarcheText3: "Każda rzeźba rodzi się ze spotkania idei z materią, a następnie powstaje bezpośrednio rękami w pracowni.",

gesteKicker: "GEST",
gesteTitle: "Ręka przed maszyną",
gesteText1: "W mojej pracowni nie ma sztucznej inteligencji, drukarki 3D, cięcia laserowego ani obrabiarek CNC. Jest tylko młotek, kowadło, spawarka, wiertarka i szlifierka kątowa.",
gesteText2: "Za pomocą tych kilku narzędzi tworzę rzeźby, czasem monumentalne, w których każda krzywizna, każda spoina i każdy detal noszą ślad ludzkiej ręki.",
gesteText3: "Nie chcę pokazywać, co potrafi technologia. Chcę pokazać, co wciąż potrafi stworzyć ludzka ręka.",
gesteQuote: "Ręka myśli przed maszyną.",
gesteText4: "Każda rzeźba zaczyna się od surowego materiału: arkusza, rury, płyty stalowej lub ze stali nierdzewnej. Tnę, formuję, uderzam, spawam i poleruję. Stopniowo materiał przestaje pełnić swoją pierwotną funkcję i staje się obecnością, symbolem, myślą.",
gesteEnding: "Wszystko zaczyna się niemal od niczego.<br>I zaczyna się nowa przygoda.",
atelierKicker: "PRACOWNIA",
atelierTitle: "Tam, gdzie materia nabiera kształtu",
atelierText1: "Pracownia jest miejscem, w którym idea spotyka się z materią. To tutaj stal i stal nierdzewna są cięte, formowane, spawane, kute, a następnie polerowane, aż stają się rzeźbą.",
atelierText2: "Każde dzieło zachowuje ślady swojego powstawania: naprężenia metalu, spoiny, poprawki oraz kolejne gesty, które stopniowo budują jego obecność.",
atelierCaption: "Tutaj każde dzieło zaczyna się od gestu.",
atelierVideoTitle: "GEST W RUCHU",
expositionsKicker: "WYSTAWY",
expositionsTitle: "Dzieła w przestrzeni",
expositionsText: "Wybór wystaw i wydarzeń, podczas których rzeźby Davida-Romaina Levasseura zaistniały w rzeczywistej przestrzeni.",

expositionsItems: [
  ["„I stało się światło”", "Centre Culturel Christiane Peugeot — Paryż"],
  ["48. Salon du Vésinet", "Théâtre du Vésinet — Le Vésinet"],
  ["5. Biennale Sztuki Współczesnej w Nolay", "Nolay"],
  ["74. Salon Groupement des Artistes du Beaujolais", "Villefranche-sur-Saône"],
  ["Gość honorowy — Salon Art et Couleurs", "Jassans-Riottier"],
  ["L’Estival des Arts et des Sens", "Udział w wystawie"],
  ["Salon d’Automne — Champs-Élysées", "Paryż — pod patronatem Georgesa Wolinskiego"],
  ["Gość honorowy — 12. Biennale La Palette", "Jassans-Riottier"],
  ["L’Art dans tous ses États", "Gleizé"],
  ["Art ALP", "Palais de Bondy — Lyon"],
  ["Courant d’Art", "Bron"],
  ["Europejskie Dni Rzemiosła Artystycznego", "Château de Fareins"],
  ["82. Salon Groupement des Artistes Beaujolais", "Villefranche-sur-Saône — prezentacja „La religieuse”"],
  ["Sculpnature — Bourg-en-Bresse", "Wystawa rzeźby w Bourg-en-Bresse"],
  ["Narodowy Dzień Artystów — Wkrótce", "2–4 października 2026 — Atelier David-Romain Levasseur"]
],
presseKicker: "PRASA",
presseTitle: "Spojrzenia na twórczość",
presseText1: "Artykuły, publikacje i spojrzenia na twórczość Davida-Romaina Levasseura.",
presseText2: "Wybór publikacji poświęconych rzeźbom, wystawom i drodze artystycznej twórcy.",

presseReportagesKicker: "PRASA I REPORTAŻE",
/* NOWE KARTY PRASOWE */

presseMetalFlashTitle: "David-Romain Levasseur w Métal Flash",
presseMetalFlashMedia: "MÉTAL FLASH",
presseMetalFlashDescription: "Prezentacja rzeźby w stali nierdzewnej oraz drogi artystycznej Davida-Romaina Levasseura.",

pressePatrioteTitle: "81. edycja Salonu Groupement des Artistes du Beaujolais",
pressePatrioteMedia: "LE PATRIOTE",
pressePatrioteDescription: "Artykuł poświęcony Salonowi Groupement des Artistes du Beaujolais i artystom prezentowanym podczas edycji 2022.",

presseSalonAutomneTitle: "Salon d’Automne — Champs-Élysées",
presseSalonAutomneMedia: "PLAKAT WYSTAWY",
presseSalonAutomneDescription: "Udział w Salon d’Automne 2014 na Polach Elizejskich w Paryżu, pod patronatem Georgesa Wolinskiego.",
presseReportagesTitle: "W prasie",

pressePublicationsKicker: "PUBLIKACJE I KATALOGI",
pressePublicationsTitle: "Wydania i wybór publikacji",
presseCatalogueTitle: "ART ALP — Palais de Bondy, Lyon",
presseCatalogueMedia: "KATALOG WYSTAWY",
presseCatalogueDescription: "David-Romain Levasseur jest prezentowany w katalogu wraz z rzeźbą « Le cœur léger ».",
presseCatalogueLink: "Zobacz katalog →",

presseParcoursKicker: "DOROBEK ARTYSTYCZNY",
presseParcoursTitle: "Wystawy i wyróżnienia",
presseDate1: "20 LISTOPADA 2012",
presseArticleTitle1: "David-Romain Levasseur tworzy gigantyczne rzeźby ze stali nierdzewnej",
presseDescription1: "Artykuł poświęcony twórczości Davida-Romaina Levasseura i jego monumentalnym rzeźbom ze stali nierdzewnej.",
presseLink1: "Przeczytaj artykuł →",

presseDate2: "3 KWIETNIA 2020",
presseArticleTitle2: "Rzeźbiarz pracujący w stali nierdzewnej tworzy « In fine confiné »",
presseDescription2: "Historia powstania « In fine confiné » oraz poszczególnych etapów tworzenia dzieła.",
presseLink2: "Przeczytaj artykuł →",

presseDate3: "27 MARCA 2023",
presseArticleTitle3: "Rzeźbiarz specjalizujący się w stali nierdzewnej chce przekształcić swój ogród w dom artystów",
presseDescription3: "Spotkanie poświęcone pracowni, drodze artystycznej i pracy Davida-Romaina Levasseura ze stalą nierdzewną.",
presseLink3: "Przeczytaj artykuł →",

presseDate4: "22 PAŹDZIERNIKA 2023",
presseArticleTitle4: "Czterdziestu artystów na Jesiennym Salonie Grupy Artystów Beaujolais",
presseDescription4: "« La religieuse », rzeźba ze stali nierdzewnej autorstwa Romaina Levasseura, została zaprezentowana na Salonie i otrzymała Nagrodę Miasta Villefranche.",
presseLink4: "Zobacz publikację →",
presseTimelineTitle1: "„I stała się światłość”",
presseTimelineText1: "Centrum Kultury Christiane Peugeot — Paryż",

presseTimelineTitle2: "48. Salon w Le Vésinet",
presseTimelineText2: "Théâtre du Vésinet — Le Vésinet",

presseTimelineTitle3: "5. Biennale Sztuki Współczesnej w Nolay",
presseTimelineText3: "Nolay",

presseTimelineTitle4: "Nagroda Bernarda Perruta",
presseTimelineText4: "74. Salon Grupy Artystów Beaujolais — Villefranche-sur-Saône",

presseTimelineTitle5: "Gość honorowy — Salon Art et Couleurs",
presseTimelineText5: "Jassans-Riottier",

presseTimelineTitle6: "Salon Jesienny",
presseTimelineText6: "Champs-Élysées — Paryż",

presseTimelineTitle7: "Gość honorowy — 12. Biennale La Palette",
presseTimelineText7: "Jassans-Riottier",

presseTimelineTitle8: "Nagroda Miasta Villefranche",
presseTimelineText8: "Villefranche-sur-Saône",

presseTimelineTitle9: "Pierwsza Nagroda Les Charmes de Lugny",
presseTimelineText9: "Lugny",

presseTimelineTitle10: "Nagroda Élisabeth Lamure",
presseTimelineText10: "Villefranche-sur-Saône",

presseTimelineTitle11: "Sztuka we wszystkich swoich formach",
presseTimelineText11: "Gleizé",

presseTimelineTitle12: "Nagroda Lokalnej Ekspresji Artystycznej",
presseTimelineText12: "Villefranche-sur-Saône",

presseTimelineTitle13: "Trofeum Poetyckiej Sztuki Oratorskiej",

presseTimelineTitle14: "Art ALP",
presseTimelineText14: "Palais de Bondy — Lyon",

presseTimelineTitle15: "Courant d’Art",
presseTimelineText15: "Bron",

presseTimelineTitle16: "Europejskie Dni Rzemiosła Artystycznego",
presseTimelineText16: "Château de Fareins",

presseTimelineTitle17: "Nagroda Miasta Villefranche",
presseTimelineText17: "„La religieuse” — 82. Salon Grupy Artystów Beaujolais — Villefranche-sur-Saône",

presse2025BookTitle: "Publikacja „L’Art comme Écho du Monde”",
presse2025BookText: "Publikacja pierwszej powieści Davida-Romaina Levasseura.",

presseTimelineTitle18: "Artmajeur",
presseArtmajeurText: "Prezentacja dzieł na międzynarodowej platformie sztuki współczesnej Artmajeur.",

presseTimelineTitle19: "Saatchi Art",
presseSaatchiText: "Prezentacja dzieł na międzynarodowej platformie Saatchi Art.",

presseAkounTitle: "Certyfikat wyceny artystycznej Akoun",
presseAkounText: "Wycena artystyczna certyfikowana przez Akoun.",

presseAslTitle: "Medal Arts-Sciences-Lettres",
presseAslText: "Wyróżnienie przyznane przez Towarzystwo Akademickie Arts-Sciences-Lettres.",

presseJnaTitle: "Narodowy Dzień Artystów",
presseJnaText: "Udział w Narodowym Dniu Artystów.",

presseTimelineTitle20: "Sculpnature — Bourg-en-Bresse",
presseSculpnatureText: "Wystawa rzeźb w Bourg-en-Bresse.",

contactKicker: "KONTAKT",
contactTitle: "Skontaktuj się",
contactText: "W sprawie wystawy, zakupu dzieła, projektu monumentalnego, współpracy lub wszelkich informacji zapraszam do kontaktu.",
contactLabelArtiste: "ARTYSTA",
contactLabelEmail: "EMAIL",
contactLabelTelephone: "TELEFON",
contactLabelAtelier: "PRACOWNIA",
contactAddress: "2603 route de Belleville<br>01090 Guéreins — Francja",
contactLabelReseaux: "MEDIA SPOŁECZNOŚCIOWE I PLATFORMY",
contactLabelProfessionnel: "INFORMACJE ZAWODOWE",
galleryDesignTitle: "PROJEKT GALERII",
galleryDesignText: "Kierownictwo artystyczne — David-Romain Levasseur<br>Fotografie — David-Romain Levasseur<br>Projekt i realizacja strony internetowej — David-Romain Levasseur,<br>© 2026 David-Romain Levasseur — Wszelkie prawa zastrzeżone.",
contactOeuvreConcernee: "Dzieło, którego dotyczy zapytanie"
},

  ru: {
    allArtworksKicker: "КОЛЛЕКЦИЯ",
allArtworksTitle: "Вся коллекция",
allArtworksIntro: "Откройте для себя все скульптуры Давида-Ромена Левассёра.",
allArtworksFilterAll: "Все",
toutesOeuvres: "Коллекция",
    accueil: "Главная",
    oeuvres: "Миры",
    retourCollection: "Вернуться к коллекции",
voirFicheComplete: "Открыть полную информацию",
    artiste: "Художник",
    demarche: "Творческий подход",
    atelier: "Мастерская",
    expositions: "Выставки",
    presse: "Пресса",
    contact: "Контакты",

    galerieVirtuelle: "Виртуальная галерея",
    sculpteur: "Скульптор",
    entree: "Войти",

    bienvenueKicker: "От материи к эмоции",
    bienvenueTitre: "Добро пожаловать",
    bienvenueTexte: "Войдите в мир, где нержавеющая сталь, сталь и свет превращаются в присутствие, символ и эмоцию.",
    passerSeuil: "Переступить порог",

    vestibuleKicker: "Галерея",
    choisirUnivers: "Выберите свой мир",
    personnages: "Персонажи",
    coeurs: "Сердца",
    symboliques: "Символическое",
    monumentales: "Монументальные работы",
    nature: "Природа и символ",
    retourEntree: "Вернуться ко входу",

    universKicker: "Мир",
    retourVestibule: "Вернуться к мирам",
    decouvrirOeuvres: "Посмотреть другие работы",

    oeuvreKicker: "Произведение",
    retourUnivers: "Вернуться в этот мир",
    retourArriere: "Назад",
    demandeInformation: "Запросить информацию",
    poidsLabel: "Вес",
    anneeLabel: "Год",
    hauteurLabel: "В",
    largeurLabel: "Ш",
    profondeurLabel: "Г",
    diametreLabel: "Ø",
    artistKicker: "СКУЛЬПТОР",
artistIntro: "Материя как язык.<br>Скульптура как фрагмент мысли.",
artistHeading: "Художник",
artistText1: "David-Romain Levasseur занимается скульптурой почти тридцать лет и в основном работает с нержавеющей сталью и сталью.",
artistText2: "Его творчество рождается из материала, ручного труда и постоянного исследования символа, живого мира и человеческого состояния.",
 demarcheKicker: "ТВОРЧЕСКИЙ ПОДХОД",
demarcheTitle: "От материала к эмоции",
demarcheText1: "Материал никогда не является самоцелью. Он становится отправной точкой для идеи, символа, вопроса или эмоции.",
demarcheText2: "Нержавеющая сталь и сталь становятся фрагментами мысли. Они позволяют говорить о жизни, человеке, его противоречиях, уязвимости и стремлениях.",
demarcheText3: "Каждая скульптура рождается из встречи идеи и материала, а затем создаётся непосредственно руками в мастерской.",

gesteKicker: "ЖЕСТ",
gesteTitle: "Рука прежде машины",
gesteText1: "В моей мастерской нет искусственного интеллекта, 3D-принтера, лазерной резки или станков с ЧПУ. Только молоток, наковальня, сварочный аппарат, дрель и угловая шлифовальная машина.",
gesteText2: "С помощью этих немногих инструментов я создаю скульптуры, иногда монументальные, в которых каждый изгиб, каждый сварной шов и каждая деталь несут след человеческой руки.",
gesteText3: "Я не стремлюсь показать, на что способна технология. Я хочу показать, что человеческая рука всё ещё способна создавать.",
gesteQuote: "Рука думает прежде машины.",
gesteText4: "Каждая скульптура начинается с исходного материала: листа, трубы, стальной пластины или пластины из нержавеющей стали. Я режу, формую, кую, свариваю и полирую. Постепенно материал утрачивает свою первоначальную функцию и становится присутствием, символом, мыслью.",
gesteEnding: "Всё начинается почти с ничего.<br>И начинается новое приключение.",
atelierKicker: "МАСТЕРСКАЯ",
atelierTitle: "Там, где материал обретает форму",
atelierText1: "Мастерская — это место, где идея встречается с материалом. Здесь сталь и нержавеющая сталь режутся, формуются, свариваются, обрабатываются молотком, а затем полируются, пока не становятся скульптурой.",
atelierText2: "Каждая работа сохраняет следы своего создания: напряжение металла, сварные швы, доработки и последовательные движения рук, которые постепенно формируют её присутствие.",
atelierCaption: "Здесь каждая работа начинается с жеста.",
atelierVideoTitle: "ЖЕСТ В ДВИЖЕНИИ",
expositionsKicker: "ВЫСТАВКИ",
expositionsTitle: "Произведения в пространстве",
expositionsText: "Подборка выставок и художественных событий, где скульптуры Давида-Ромена Левассёра были представлены в реальном пространстве.",

expositionsItems: [
  ["«И стал свет»", "Культурный центр Кристианы Пежо — Париж"],
  ["48-й Salon du Vésinet", "Théâtre du Vésinet — Le Vésinet"],
  ["5-я биеннале современного искусства в Ноле", "Nolay"],
  ["74-й салон Groupement des Artistes du Beaujolais", "Villefranche-sur-Saône"],
  ["Почётный гость — Salon Art et Couleurs", "Jassans-Riottier"],
  ["L’Estival des Arts et des Sens", "Участие в выставке"],
  ["Salon d’Automne — Елисейские Поля", "Париж — под патронажем Жоржа Волински"],
  ["Почётный гость — 12-я биеннале La Palette", "Jassans-Riottier"],
  ["L’Art dans tous ses États", "Gleizé"],
  ["Art ALP", "Palais de Bondy — Лион"],
  ["Courant d’Art", "Bron"],
  ["Европейские дни художественных ремёсел", "Château de Fareins"],
  ["82-й салон Groupement des Artistes Beaujolais", "Villefranche-sur-Saône — представлена работа «La religieuse»"],
  ["Sculpnature — Bourg-en-Bresse", "Выставка скульптуры в Bourg-en-Bresse"],
  ["Национальный день художников — Скоро", "2–4 октября 2026 — мастерская David-Romain Levasseur"]
],
presseKicker: "ПРЕССА",
presseTitle: "Взгляд на творчество",
presseText1: "Статьи, публикации и различные взгляды на творчество Давида-Ромена Левассёра.",
presseText2: "Подборка публикаций, посвящённых скульптурам, выставкам и творческому пути художника.",

presseReportagesKicker: "ПРЕССА И РЕПОРТАЖИ",
/* НОВЫЕ ПРЕСС-МАТЕРИАЛЫ */

presseMetalFlashTitle: "Давид-Ромен Левассёр в Métal Flash",
presseMetalFlashMedia: "MÉTAL FLASH",
presseMetalFlashDescription: "Материал о скульптуре из нержавеющей стали и творческом пути Давида-Ромена Левассёра.",

pressePatrioteTitle: "81-й салон Groupement des Artistes du Beaujolais",
pressePatrioteMedia: "LE PATRIOTE",
pressePatrioteDescription: "Статья о салоне Groupement des Artistes du Beaujolais и художниках, представленных на выставке 2022 года.",

presseSalonAutomneTitle: "Salon d’Automne — Елисейские Поля",
presseSalonAutomneMedia: "АФИША ВЫСТАВКИ",
presseSalonAutomneDescription: "Участие в Salon d’Automne 2014 на Елисейских Полях в Париже под патронажем Жоржа Волински.",
presseReportagesTitle: "В прессе",

pressePublicationsKicker: "ПУБЛИКАЦИИ И КАТАЛОГИ",
pressePublicationsTitle: "Издания и подборки",
presseCatalogueTitle: "ART ALP — Дворец Бонди, Лион",
presseCatalogueMedia: "КАТАЛОГ ВЫСТАВКИ",
presseCatalogueDescription: "David-Romain Levasseur представлен в каталоге со скульптурой « Le cœur léger ».",
presseCatalogueLink: "Посмотреть каталог →",

presseParcoursKicker: "ТВОРЧЕСКИЙ ПУТЬ",
presseParcoursTitle: "Выставки и награды",
presseDate1: "20 НОЯБРЯ 2012",
presseArticleTitle1: "David-Romain Levasseur создаёт гигантские скульптуры из нержавеющей стали",
presseDescription1: "Материал о творчестве David-Romain Levasseur и его монументальных скульптурах из нержавеющей стали.",
presseLink1: "Читать статью →",

presseDate2: "3 АПРЕЛЯ 2020",
presseArticleTitle2: "Скульптор по нержавеющей стали создаёт « In fine confiné »",
presseDescription2: "История создания « In fine confiné » и различных этапов работы над скульптурой.",
presseLink2: "Читать статью →",

presseDate3: "27 МАРТА 2023",
presseArticleTitle3: "Скульптор по нержавеющей стали хочет превратить свой сад в дом художников",
presseDescription3: "Материал о мастерской, творческом пути и работе David-Romain Levasseur с нержавеющей сталью.",
presseLink3: "Читать статью →",

presseDate4: "22 ОКТЯБРЯ 2023",
presseArticleTitle4: "Сорок художников на Осеннем салоне объединения художников Божоле",
presseDescription4: "Скульптура Romain Levasseur « La religieuse » из нержавеющей стали представлена на Салоне и удостоена премии города Вильфранш.",
presseLink4: "Посмотреть публикацию →",
presseTimelineTitle1: "«И стал свет»",
presseTimelineText1: "Культурный центр Christiane Peugeot — Париж",

presseTimelineTitle2: "48-й Салон Ле-Везине",
presseTimelineText2: "Théâtre du Vésinet — Le Vésinet",

presseTimelineTitle3: "5-я биеннале современного искусства в Ноле",
presseTimelineText3: "Nolay",

presseTimelineTitle4: "Премия Бернара Перрю",
presseTimelineText4: "74-й Салон группы художников Божоле — Villefranche-sur-Saône",

presseTimelineTitle5: "Почётный гость — Salon Art et Couleurs",
presseTimelineText5: "Jassans-Riottier",

presseTimelineTitle6: "Осенний салон",
presseTimelineText6: "Елисейские Поля — Париж",

presseTimelineTitle7: "Почётный гость — 12-я биеннале La Palette",
presseTimelineText7: "Jassans-Riottier",

presseTimelineTitle8: "Премия города Вильфранш",
presseTimelineText8: "Villefranche-sur-Saône",

presseTimelineTitle9: "Первая премия Les Charmes de Lugny",
presseTimelineText9: "Lugny",

presseTimelineTitle10: "Премия Элизабет Ламюр",
presseTimelineText10: "Villefranche-sur-Saône",

presseTimelineTitle11: "Искусство во всех его формах",
presseTimelineText11: "Gleizé",

presseTimelineTitle12: "Премия за местное художественное творчество",
presseTimelineText12: "Villefranche-sur-Saône",

presseTimelineTitle13: "Трофей поэтического ораторского искусства",

presseTimelineTitle14: "Art ALP",
presseTimelineText14: "Palais de Bondy — Лион",

presseTimelineTitle15: "Courant d’Art",
presseTimelineText15: "Bron",

presseTimelineTitle16: "Европейские дни художественных ремёсел",
presseTimelineText16: "Château de Fareins",

presseTimelineTitle17: "Премия города Вильфранш",
presseTimelineText17: "« La religieuse » — 82-й Салон группы художников Божоле — Villefranche-sur-Saône",

presse2025BookTitle: "Публикация романа «L’Art comme Écho du Monde»",
presse2025BookText: "Публикация первого романа Давида-Ромена Левассёра.",

presseTimelineTitle18: "Artmajeur",
presseArtmajeurText: "Представление работ на международной платформе современного искусства Artmajeur.",

presseTimelineTitle19: "Saatchi Art",
presseSaatchiText: "Представление работ на международной платформе Saatchi Art.",

presseAkounTitle: "Сертификация художественной котировки Akoun",
presseAkounText: "Художественная котировка, сертифицированная Akoun.",

presseAslTitle: "Медаль Arts-Sciences-Lettres",
presseAslText: "Награда, присуждённая Академическим обществом Arts-Sciences-Lettres.",

presseJnaTitle: "Национальный день художников",
presseJnaText: "Участие в Национальном дне художников.",

presseTimelineTitle20: "Sculpnature — Бурк-ан-Брес",
presseSculpnatureText: "Выставка скульптур в Бурк-ан-Брес.",

contactKicker: "КОНТАКТ",
contactTitle: "Связаться",
contactText: "По вопросам выставок, приобретения работ, монументальных проектов, сотрудничества или получения дополнительной информации свяжитесь со мной.",
contactLabelArtiste: "ХУДОЖНИК",
contactLabelEmail: "ЭЛЕКТРОННАЯ ПОЧТА",
contactLabelTelephone: "ТЕЛЕФОН",
contactLabelAtelier: "МАСТЕРСКАЯ",
contactAddress: "2603 route de Belleville<br>01090 Guéreins — Франция",
contactLabelReseaux: "СОЦИАЛЬНЫЕ СЕТИ И ПЛАТФОРМЫ",
contactLabelProfessionnel: "ПРОФЕССИОНАЛЬНАЯ ИНФОРМАЦИЯ",
galleryDesignTitle: "КОНЦЕПЦИЯ ГАЛЕРЕИ",
galleryDesignText: "Художественное руководство — David-Romain Levasseur<br>Фотографии — David-Romain Levasseur<br>Дизайн и разработка сайта — David-Romain Levasseur<br>© 2026 David-Romain Levasseur — Все права защищены.",
contactOeuvreConcernee: "Работа, о которой идёт речь"
},

ar: {
  allArtworksKicker: "المجموعة",
allArtworksTitle: "المجموعة الكاملة",
allArtworksIntro: "اكتشف جميع منحوتات David-Romain Levasseur.",
allArtworksFilterAll: "الكل",
toutesOeuvres: "المجموعة",
  accueil: "الرئيسية",
  oeuvres: "العوالم",
  retourCollection: "العودة إلى المجموعة",
voirFicheComplete: "عرض تفاصيل العمل",
  artiste: "الفنان",
  demarche: "النهج الفني",
  atelier: "المرسم",
  expositions: "المعارض",
  presse: "الصحافة",
  contact: "اتصال",

  galerieVirtuelle: "المعرض الافتراضي",
  sculpteur: "نحات",
  entree: "دخول",

  bienvenueKicker: "من المادة إلى الإحساس",
  bienvenueTitre: "مرحبًا",
  bienvenueTexte: "ادخل إلى عالم تتحول فيه الفولاذ المقاوم للصدأ والفولاذ والضوء إلى حضور ورمز وإحساس.",
  passerSeuil: "عبور العتبة",

  vestibuleKicker: "المعرض",
  choisirUnivers: "اختر عالمك",
  personnages: "الشخصيات",
  coeurs: "القلوب",
  symboliques: "الرمزي",
  monumentales: "الأعمال الضخمة",
  nature: "الطبيعة كرمز",
  retourEntree: "العودة إلى المدخل",

  universKicker: "العالم",
  retourVestibule: "العودة إلى العوالم",
  decouvrirOeuvres: "اكتشف الأعمال الأخرى",

  oeuvreKicker: "عمل فني",
  retourUnivers: "العودة إلى العالم",
  retourArriere: "رجوع",
  demandeInformation: "طلب معلومات",
  poidsLabel: "الوزن",
  anneeLabel: "السنة",
  hauteurLabel: "ع",
  largeurLabel: "ر",
  profondeurLabel: "عُمق",
  diametreLabel: "Ø",

  artistKicker: "النحات",
  artistIntro: "المادة كلغة.<br>والنحت كجزء من الفكر.",
  artistHeading: "الفنان",
  artistText1: "يمارس دافيد-رومان لوفاسور فن النحت منذ ما يقارب ثلاثين عامًا، ويعمل بشكل أساسي بالفولاذ المقاوم للصدأ والفولاذ.",
  artistText2: "ينطلق عمله من المادة والعمل اليدوي، ومن بحث مستمر حول الرمز والحياة والحالة الإنسانية.",

  demarcheKicker: "النهج الفني",
  demarcheTitle: "من المادة إلى الإحساس",
  demarcheText1: "المادة ليست غاية في حد ذاتها، بل هي نقطة انطلاق لفكرة أو رمز أو سؤال أو إحساس.",
  demarcheText2: "يصبح الفولاذ المقاوم للصدأ والفولاذ أجزاءً من الفكر، ويتيحان الحديث عن الحياة والإنسان وتناقضاته وهشاشته وتطلعاته.",
  demarcheText3: "تولد كل منحوتة من لقاء بين فكرة ومادة، ثم تتشكل مباشرة باليد داخل المرسم.",

  gesteKicker: "اليد",
  gesteTitle: "اليد قبل الآلة",
  gesteText1: "في مرسمي لا يوجد ذكاء اصطناعي ولا طابعة ثلاثية الأبعاد ولا قطع بالليزر ولا تحكم رقمي. فقط مطرقة وسندان وجهاز لحام ومثقاب وجلاخة.",
  gesteText2: "بهذه الأدوات القليلة أصنع منحوتات، وأحيانًا أعمالًا ضخمة، تحمل كل انحناءة وكل لحام وكل تفصيل فيها أثر اليد البشرية.",
  gesteText3: "لا أسعى إلى إظهار ما تستطيع التكنولوجيا فعله، بل إلى إظهار ما لا تزال اليد البشرية قادرة على خلقه.",
  gesteQuote: "اليد تفكر قبل الآلة.",
  gesteText4: "تبدأ كل منحوتة من مادة خام: صفيحة أو أنبوب أو لوح من الفولاذ أو الفولاذ المقاوم للصدأ. أقطع وأشكل وأطرق وألحم وأصقل. شيئًا فشيئًا، تترك المادة وظيفتها الأصلية لتصبح حضورًا ورمزًا وفكرة.",
  gesteEnding: "كل شيء يبدأ من لا شيء تقريبًا.<br>ثم تبدأ مغامرة جديدة.",

  atelierKicker: "المرسم",
  atelierTitle: "حيث تتشكل المادة",
  atelierText1: "المرسم هو المكان الذي تلتقي فيه الفكرة بالمادة. هنا يُقطع الفولاذ والفولاذ المقاوم للصدأ ويُشكَّل ويُلحم ويُطرق ثم يُصقل حتى يصبح منحوتة.",
  atelierText2: "تحتفظ كل قطعة بآثار صناعتها: توترات المعدن واللحامات والتعديلات والحركات المتعاقبة التي تبني حضورها تدريجيًا.",
  atelierCaption: "هنا يبدأ كل عمل بحركة من اليد.",
atelierVideoTitle: "الحركة في أثناء العمل",
expositionsKicker: "المعارض",
expositionsTitle: "الأعمال في الفضاء",
expositionsText: "مجموعة مختارة من المعارض واللقاءات الفنية التي عُرضت فيها منحوتات دافيد-رومان لوفاسور داخل الفضاء الحقيقي.",

expositionsItems: [
  ["« وليكن النور »", "مركز كريستيان بيجو الثقافي — باريس"],
  ["الدورة 48 من Salon du Vésinet", "Théâtre du Vésinet — Le Vésinet"],
  ["الدورة الخامسة لبينالي الفن المعاصر في Nolay", "Nolay"],
  ["الدورة 74 لصالون Groupement des Artistes du Beaujolais", "Villefranche-sur-Saône"],
  ["ضيف الشرف — Salon Art et Couleurs", "Jassans-Riottier"],
  ["L’Estival des Arts et des Sens", "المشاركة في المعرض"],
  ["Salon d’Automne — الشانزليزيه", "باريس — تحت رعاية Georges Wolinski"],
  ["ضيف الشرف — الدورة 12 من Biennale de La Palette", "Jassans-Riottier"],
  ["L’Art dans tous ses États", "Gleizé"],
  ["Art ALP", "قصر بوندي — ليون"],
  ["Courant d’Art", "Bron"],
  ["الأيام الأوروبية للحرف الفنية", "Château de Fareins"],
  ["الدورة 82 لصالون Groupement des Artistes Beaujolais", "Villefranche-sur-Saône — عرض منحوتة « La religieuse »"],
  ["Sculpnature — Bourg-en-Bresse", "معرض منحوتات في Bourg-en-Bresse"],
  ["اليوم الوطني للفنانين — قريبًا", "من 2 إلى 4 أكتوبر 2026 — مرسم David-Romain Levasseur"]
],
presseKicker: "الصحافة",
presseTitle: "نظرات إلى العمل",
presseText1: "مقالات ومنشورات ونظرات مختلفة إلى أعمال دافيد-رومان لوفاسور.",
presseText2: "مجموعة مختارة من المنشورات المخصصة للمنحوتات والمعارض والمسيرة الفنية للفنان.",

presseReportagesKicker: "الصحافة والتقارير",
/* بطاقات صحفية جديدة */

presseMetalFlashTitle: "دافيد-رومان لوفاسور في Métal Flash",
presseMetalFlashMedia: "MÉTAL FLASH",
presseMetalFlashDescription: "تقديم لأعمال دافيد-رومان لوفاسور في نحت الفولاذ المقاوم للصدأ ولمسيرته الفنية.",

pressePatrioteTitle: "الدورة 81 لصالون Groupement des Artistes du Beaujolais",
pressePatrioteMedia: "LE PATRIOTE",
pressePatrioteDescription: "مقال عن صالون Groupement des Artistes du Beaujolais والفنانين المشاركين في دورة 2022.",

presseSalonAutomneTitle: "Salon d’Automne — الشانزليزيه",
presseSalonAutomneMedia: "ملصق المعرض",
presseSalonAutomneDescription: "المشاركة في Salon d’Automne لعام 2014 في شارع الشانزليزيه بباريس، تحت رعاية Georges Wolinski.",
presseReportagesTitle: "في الصحافة",

pressePublicationsKicker: "المنشورات والكتالوجات",
pressePublicationsTitle: "الإصدارات والاختيارات",
presseCatalogueTitle: "ART ALP — قصر بوندي، ليون",
presseCatalogueMedia: "كتالوج المعرض",
presseCatalogueDescription: "يظهر David-Romain Levasseur في كتالوج المعرض مع منحوتة « Le cœur léger ».",
presseCatalogueLink: "عرض الكتالوج ←",

presseParcoursKicker: "المسيرة الفنية",
presseParcoursTitle: "المعارض والتكريمات",
presseDate1: "20 نوفمبر 2012",
presseArticleTitle1: "دافيد-رومان لوفاسور ينحت أعمالًا ضخمة من الفولاذ المقاوم للصدأ",
presseDescription1: "مقال يسلّط الضوء على أعمال دافيد-رومان لوفاسور ومنحوتاته الضخمة المصنوعة من الفولاذ المقاوم للصدأ.",
presseLink1: "قراءة المقال ←",

presseDate2: "3 أبريل 2020",
presseArticleTitle2: "نحّات الفولاذ المقاوم للصدأ يبدع « In fine confiné »",
presseDescription2: "نظرة على نشأة « In fine confiné » والمراحل المختلفة لإنجاز هذا العمل.",
presseLink2: "قراءة المقال ←",

presseDate3: "27 مارس 2023",
presseArticleTitle3: "نحّات متخصص في الفولاذ المقاوم للصدأ يريد تحويل حديقته إلى فضاء للفنانين",
presseDescription3: "لقاء حول مرسم دافيد-رومان لوفاسور ومسيرته الفنية وعمله بالفولاذ المقاوم للصدأ.",
presseLink3: "قراءة المقال ←",

presseDate4: "22 أكتوبر 2023",
presseArticleTitle4: "أربعون فنانًا في الصالون الخريفي لتجمع فناني بوجوليه",
presseDescription4: "عُرض منحوت « La religieuse » المصنوع من الفولاذ المقاوم للصدأ لرومان لوفاسور ضمن أعمال الصالون، وحصل على جائزة مدينة فيلفرانش.",
presseLink4: "عرض المنشور ←",
presseTimelineTitle1: "« وليكن نور »",
presseTimelineText1: "مركز كريستيان بيجو الثقافي — باريس",

presseTimelineTitle2: "صالون لو فيزينيه الثامن والأربعون",
presseTimelineText2: "مسرح لو فيزينيه — Le Vésinet",

presseTimelineTitle3: "بينالي نولاي الخامس للفن المعاصر",
presseTimelineText3: "Nolay",

presseTimelineTitle4: "جائزة برنار بيرو",
presseTimelineText4: "الصالون الرابع والسبعون لتجمع فناني بوجوليه — Villefranche-sur-Saône",

presseTimelineTitle5: "ضيف الشرف — صالون Art et Couleurs",
presseTimelineText5: "Jassans-Riottier",

presseTimelineTitle6: "صالون الخريف",
presseTimelineText6: "الشانزليزيه — باريس",

presseTimelineTitle7: "ضيف الشرف — بينالي La Palette الثاني عشر",
presseTimelineText7: "Jassans-Riottier",

presseTimelineTitle8: "جائزة مدينة فيلفرانش",
presseTimelineText8: "Villefranche-sur-Saône",

presseTimelineTitle9: "الجائزة الأولى لـ Les Charmes de Lugny",
presseTimelineText9: "Lugny",

presseTimelineTitle10: "جائزة إليزابيث لامور",
presseTimelineText10: "Villefranche-sur-Saône",

presseTimelineTitle11: "الفن بكل أشكاله",
presseTimelineText11: "Gleizé",

presseTimelineTitle12: "جائزة التعبير الفني المحلي",
presseTimelineText12: "Villefranche-sur-Saône",

presseTimelineTitle13: "كأس فن الشعر والإلقاء",

presseTimelineTitle14: "Art ALP",
presseTimelineText14: "قصر بوندي — ليون",

presseTimelineTitle15: "Courant d’Art",
presseTimelineText15: "برون",

presseTimelineTitle16: "الأيام الأوروبية للحرف الفنية",
presseTimelineText16: "قصر فاران",

presseTimelineTitle17: "جائزة مدينة فيلفرانش",
presseTimelineText17: "« La religieuse » — الصالون الثاني والثمانون لتجمع فناني بوجوليه — فيلفرانش سور سون",

presse2025BookTitle: "صدور رواية « الفن كصدى للعالم »",
presse2025BookText: "صدور الرواية الأولى لديفيد-رومان لوفاسور.",

presseTimelineTitle18: "Artmajeur",
presseArtmajeurText: "عرض الأعمال على منصة Artmajeur الدولية للفن المعاصر.",
presseTimelineTitle19: "Saatchi Art",
presseSaatchiText: "عرض الأعمال على منصة Saatchi Art الدولية.",
presseAkounTitle: "شهادة التقييم الفني Akoun",
presseAkounText: "تقييم فني معتمد من Akoun.",
presseAslTitle: "ميدالية الفنون والعلوم والآداب",
presseAslText: "وسام منحته الجمعية الأكاديمية للفنون والعلوم والآداب.",
presseJnaTitle: "اليوم الوطني للفنانين",
presseJnaText: "المشاركة في اليوم الوطني للفنانين.",
presseTimelineTitle20: "Sculpnature — بورغ أون بريس",
presseSculpnatureText: "معرض للنحت في بورغ أون بريس.",
contactKicker: "اتصال",
contactTitle: "للتواصل",
contactText: "لإقامة معرض، أو اقتناء عمل فني، أو مشروع ضخم، أو تعاون، أو لأي طلب معلومات، يمكنكم التواصل معي.",
contactLabelArtiste: "الفنان",
contactLabelEmail: "البريد الإلكتروني",
contactLabelTelephone: "الهاتف",
contactLabelAtelier: "المرسم",
contactAddress: "2603 طريق بيلفيل<br>01090 غيران — فرنسا",
contactLabelReseaux: "شبكات التواصل والمنصات",
contactLabelProfessionnel: "المعلومات المهنية",
galleryDesignTitle: "تصميم المعرض",
galleryDesignText: "الإدارة الفنية — David-Romain Levasseur<br>التصوير — David-Romain Levasseur<br>تصميم وتطوير الموقع — David-Romain Levasseur<br>© 2026 David-Romain Levasseur — جميع الحقوق محفوظة.",contactOeuvreConcernee: "العمل الفني المعني"
},
};
/* TRADUCTIONS DES EXPOSITIONS RÉCENTES — 2026 */

const expositionsRecentes2026 = {
  ru: [
    [
      "Национальные дни художников Франции",
      "3 и 4 октября 2026 года — Guéreins. Мастерская и маршрут скульптур были открыты для публики."
    ],
    [
      "L’Art contemporain s’Aix pose — Казино Grand Cercle",
      "8–15 октября 2026 года — Aix-les-Bains. Коллективная выставка со скульптурами David-Romain Levasseur."
    ],
    [
      "85-й Салон Groupement des Artistes du Beaujolais",
      "Октябрь – 1 ноября 2026 года — Salle des Échevins, Villefranche-sur-Saône. Гран-при Салона за совокупность представленных произведений и премия города за скульптуру « Le Gardien du Cœur » («Хранитель сердца»)."
    ]
  ],

  ar: [
    [
      "الأيام الوطنية للفنانين في فرنسا",
      "3 و4 أكتوبر 2026 — غيران. فتح الأبواب للجمهور لزيارة المرسم ومسار المنحوتات."
    ],
    [
      "L’Art contemporain s’Aix pose — كازينو Grand Cercle",
      "من 8 إلى 15 أكتوبر 2026 — إيكس ليه بان. معرض جماعي بمشاركة منحوتات دافيد-رومان لوفاسور."
    ],
    [
      "الدورة الخامسة والثمانون لصالون تجمّع فناني بوجوليه",
      "أكتوبر – 1 نوفمبر 2026 — قاعة الإيشڤان، فيلفرانش سور سون. الجائزة الكبرى للصالون عن مجمل الأعمال المعروضة، وجائزة المدينة عن منحوتة « Le Gardien du Cœur » (حارس القلب)."
  ]
  ],
  zh: [
    [
      "法国全国艺术家日",
      "2026年10月3日和4日 — Guéreins。工作室和雕塑游览路线向公众开放。"
    ],
    [
      "L’Art contemporain s’Aix pose — Grand Cercle 赌场",
      "2026年10月8日至15日 — Aix-les-Bains。群展展出了 David-Romain Levasseur 的雕塑作品。"
    ],
    [
      "第85届 Groupement des Artistes du Beaujolais 艺术沙龙",
      "2026年10月至11月1日 — Villefranche-sur-Saône，Salle des Échevins。艺术家凭全部参展作品荣获沙龙大奖，雕塑《Le Gardien du Cœur》（心之守护者）荣获市奖。"
    ]
  ],

  ja: [
    [
      "フランス全国アーティストデー",
      "2026年10月3日・4日 — Guéreins。アトリエと彫刻散策コースを一般公開。"
    ],
    [
      "L’Art contemporain s’Aix pose — Grand Cercle カジノ",
      "2026年10月8日～15日 — Aix-les-Bains。David-Romain Levasseur の彫刻が出展されたグループ展。"
    ],
    [
      "第85回 Groupement des Artistes du Beaujolais サロン",
      "2026年10月～11月1日 — Villefranche-sur-Saône、Salle des Échevins。出展作品全体に対してサロン・グランプリ、彫刻《Le Gardien du Cœur》（心の守護者）に市賞が授与されました。"
    ]
  ],
  de: [
    [
      "Nationale Künstlertage",
      "3. und 4. Oktober 2026 — Guéreins. Das Atelier und der Skulpturenparcours waren für das Publikum geöffnet."
    ],
    [
      "L’Art contemporain s’Aix pose — Casino Grand Cercle",
      "8. bis 15. Oktober 2026 — Aix-les-Bains. Gruppenausstellung mit Skulpturen von David-Romain Levasseur."
    ],
    [
      "85. Salon des Groupement des Artistes du Beaujolais",
      "Oktober – 1. November 2026 — Salle des Échevins, Villefranche-sur-Saône. Großer Preis des Salons für die Gesamtheit der ausgestellten Werke und Preis der Stadt für „Le Gardien du Cœur“ (Der Hüter des Herzens)."
    ]
  ],

  pl: [
    [
      "Narodowe Dni Artystów",
      "3 i 4 października 2026 — Guéreins. Otwarcie pracowni i trasy rzeźb dla publiczności."
    ],
    [
      "L’Art contemporain s’Aix pose — Kasyno Grand Cercle",
      "8–15 października 2026 — Aix-les-Bains. Wystawa zbiorowa z udziałem rzeźb Davida-Romaina Levasseura."
    ],
    [
      "85. Salon Groupement des Artistes du Beaujolais",
      "Październik – 1 listopada 2026 — Salle des Échevins, Villefranche-sur-Saône. Grand Prix Salonu za ogół zaprezentowanych prac oraz Nagroda Miasta za „Le Gardien du Cœur” (Strażnika serca)."
    ]
  ],
   es: [
    [
      "Jornadas Nacionales de los Artistas",
      "3 y 4 de octubre de 2026 — Guéreins. Apertura del taller y del recorrido de esculturas al público."
    ],
    [
      "L’Art contemporain s’Aix pose — Casino Grand Cercle",
      "Del 8 al 15 de octubre de 2026 — Aix-les-Bains. Exposición colectiva con esculturas de David-Romain Levasseur."
    ],
    [
      "85.º Salón del Groupement des Artistes du Beaujolais",
      "Octubre – 1 de noviembre de 2026 — Sala de los Échevins, Villefranche-sur-Saône. Gran Premio del Salón por el conjunto de las obras presentadas y Premio de la Ciudad por « Le Gardien du Cœur » (El guardián del corazón)."
    ]
  ],

  it: [
    [
      "Giornate nazionali degli artisti",
      "3 e 4 ottobre 2026 — Guéreins. Apertura al pubblico dell’atelier e del percorso di sculture."
    ],
    [
      "L’Art contemporain s’Aix pose — Casinò Grand Cercle",
      "Dall’8 al 15 ottobre 2026 — Aix-les-Bains. Mostra collettiva con le sculture di David-Romain Levasseur."
    ],
    [
      "85º Salone del Groupement des Artistes du Beaujolais",
      "Ottobre – 1º novembre 2026 — Salle des Échevins, Villefranche-sur-Saône. Gran Premio del Salone per l’insieme delle opere presentate e Premio della Città per « Le Gardien du Cœur » (Il guardiano del cuore)."
    ]
  ],
  fr: [
    [
      "Journées nationales des artistes",
      "3 et 4 octobre 2026 — Guéreins. Ouverture de l’atelier et du parcours de sculptures au public."
    ],
    [
      "L’Art contemporain s’Aix pose — Casino Grand Cercle",
      "8 au 15 octobre 2026 — Aix-les-Bains. Exposition collective avec les sculptures de David-Romain Levasseur."
    ],
    [
      "85e Salon du Groupement des Artistes du Beaujolais",
      "Octobre – 1er novembre 2026 — Salle des Échevins, Villefranche-sur-Saône. Grand Prix du Salon pour l’ensemble des œuvres présentées et Prix de la Ville pour « Le Gardien du Cœur »."
    ]
  ],

  en: [
    [
      "France’s National Artists’ Days",
      "3–4 October 2026 — Guéreins. The studio and sculpture trail opened to the public."
    ],
    [
      "L’Art contemporain s’Aix pose — Grand Cercle Casino",
      "8–15 October 2026 — Aix-les-Bains. Group exhibition featuring sculptures by David-Romain Levasseur."
    ],
    [
      "85th Groupement des Artistes du Beaujolais Salon",
      "October – 1 November 2026 — Salle des Échevins, Villefranche-sur-Saône. Salon Grand Prize for the full selection of exhibited works and City Award for “Le Gardien du Cœur” (The Guardian of the Heart)."
    ]
  ]
};

Object.entries(expositionsRecentes2026).forEach(([langue, expositions]) => {
  const liste = traductions[langue]?.expositionsItems;

  if (Array.isArray(liste)) {
    liste.splice(14, liste.length - 14, ...expositions);
  }
});
function appliquerLangue(langue) {
  /* NOUVEAUX ARTICLES — FRANÇAIS / ANGLAIS */

const articlesPresse2026 = {
  fr: {
    lien: "Agrandir l’article →",
    articles: [
      [
        "presse-distinctions-2026",
        "27 OCTOBRE 2026",
        "Trois distinctions dont une nationale pour le sculpteur David-Romain Levasseur",
        "Une année marquée par la médaille d’étain Arts-Sciences-Lettres, le Grand Prix du Salon du GAB et le Prix de la Ville de Villefranche-sur-Saône."
      ],
      [
        "presse-patriote-2026",
        "2026",
        "2026, l’année de toutes les consécrations pour le sculpteur David-Romain Levasseur",
        "Retour sur près de trente années de création et sur les distinctions qui jalonnent une nouvelle étape du parcours de l’artiste."
      ],
      [
        "presse-aix-2026",
        "7 OCTOBRE 2026",
        "L’art contemporain s’invite au casino Grand Cercle",
        "Présentation de l’exposition collective à Aix-les-Bains, du 8 au 15 octobre 2026, avec les sculptures de David-Romain Levasseur."
      ],
      [
        "presse-jna-2026",
        "2026",
        "Un parcours de sculptures à ciel ouvert pour les Journées nationales des artistes",
        "À Guéreins, une découverte des sculptures en plein air à l’occasion de l’ouverture au public les 3 et 4 octobre 2026."
      ]
    ]
  },
   ru: {
    lien: "Увеличить статью →",
    articles: [
      [
        "presse-distinctions-2026",
        "27 ОКТЯБРЯ 2026",
        "Три награды, в том числе одна национальная, для скульптора David-Romain Levasseur",
        "Год, отмеченный оловянной медалью Arts-Sciences-Lettres, Гран-при Салона GAB и премией города Villefranche-sur-Saône."
      ],
      [
        "presse-patriote-2026",
        "2026",
        "2026 год: признание скульптора David-Romain Levasseur",
        "Взгляд на почти тридцать лет творчества и награды, открывающие новый этап в творческом пути художника."
      ],
      [
        "presse-aix-2026",
        "7 ОКТЯБРЯ 2026",
        "Современное искусство приходит в казино Grand Cercle",
        "Представление коллективной выставки в Aix-les-Bains, проходившей с 8 по 15 октября 2026 года с участием скульптур David-Romain Levasseur."
      ],
      [
        "presse-jna-2026",
        "2026",
        "Маршрут скульптур под открытым небом в рамках Национальных дней художников",
        "Знакомство со скульптурами под открытым небом в Guéreins во время открытых посещений 3 и 4 октября 2026 года."
      ]
    ]
  },

  ar: {
    lien: "تكبير المقال ←",
    articles: [
      [
        "presse-distinctions-2026",
        "27 أكتوبر 2026",
        "ثلاثة تكريمات، بينها تكريم وطني، للنحات دافيد-رومان لوفاسور",
        "عام تميّز بالحصول على ميدالية القصدير من Arts-Sciences-Lettres، والجائزة الكبرى لصالون GAB، وجائزة مدينة فيلفرانش سور سون."
      ],
      [
        "presse-patriote-2026",
        "2026",
        "2026: عام التكريمات للنحات دافيد-رومان لوفاسور",
        "نظرة على ما يقارب ثلاثين عامًا من الإبداع، وعلى التكريمات التي تفتح مرحلة جديدة في مسيرة الفنان."
      ],
      [
        "presse-aix-2026",
        "7 أكتوبر 2026",
        "الفن المعاصر يحلّ ضيفًا على كازينو Grand Cercle",
        "تقديم المعرض الجماعي الذي أُقيم في إيكس ليه بان من 8 إلى 15 أكتوبر 2026، بمشاركة منحوتات دافيد-رومان لوفاسور."
      ],
      [
        "presse-jna-2026",
        "2026",
        "مسار منحوتات في الهواء الطلق بمناسبة الأيام الوطنية للفنانين",
        "اكتشاف المنحوتات في الهواء الطلق في غيران خلال فتح الأبواب للجمهور يومي 3 و4 أكتوبر 2026."
      ]
    ]
  },
   zh: {
    lien: "放大查看文章 →",
    articles: [
      [
        "presse-distinctions-2026",
        "2026年10月27日",
        "雕塑家 David-Romain Levasseur 荣获三项荣誉，其中包括一项全国性荣誉",
        "这一年，艺术家荣获 Arts-Sciences-Lettres 锡质奖章、GAB 艺术沙龙大奖以及 Villefranche-sur-Saône 市奖。"
      ],
      [
        "presse-patriote-2026",
        "2026年",
        "2026年：雕塑家 David-Romain Levasseur 收获认可的一年",
        "回顾艺术家近三十年的创作历程，以及标志其艺术生涯迈入新阶段的多项荣誉。"
      ],
      [
        "presse-aix-2026",
        "2026年10月7日",
        "当代艺术走进 Grand Cercle 赌场",
        "介绍于2026年10月8日至15日在 Aix-les-Bains 举办的群展，其中展出了 David-Romain Levasseur 的雕塑作品。"
      ],
      [
        "presse-jna-2026",
        "2026年",
        "全国艺术家日期间的露天雕塑漫游",
        "2026年10月3日和4日，公众走进 Guéreins，在户外探索雕塑作品。"
      ]
    ]
  },

  ja: {
    lien: "記事を拡大する →",
    articles: [
      [
        "presse-distinctions-2026",
        "2026年10月27日",
        "彫刻家 David-Romain Levasseur、全国的な栄誉を含む3つの賞を受賞",
        "Arts-Sciences-Lettres の錫メダル、GAB サロンのグランプリ、Villefranche-sur-Saône 市賞に輝いた一年。"
      ],
      [
        "presse-patriote-2026",
        "2026年",
        "2026年：彫刻家 David-Romain Levasseur が数々の栄誉に輝いた年",
        "約30年にわたる創作活動と、芸術家としての新たな一歩を刻む数々の受賞を振り返ります。"
      ],
      [
        "presse-aix-2026",
        "2026年10月7日",
        "現代アートが Grand Cercle カジノへ",
        "2026年10月8日から15日まで Aix-les-Bains で開催され、David-Romain Levasseur の彫刻が出展されたグループ展の紹介。"
      ],
      [
        "presse-jna-2026",
        "2026年",
        "全国アーティストデーに巡る野外彫刻",
        "2026年10月3日と4日の一般公開で、Guéreins の野外彫刻を楽しむ機会が設けられました。"
      ]
    ]
  },
   de: {
    lien: "Artikel vergrößern →",
    articles: [
      [
        "presse-distinctions-2026",
        "27. OKTOBER 2026",
        "Drei Auszeichnungen, darunter eine nationale Ehrung, für den Bildhauer David-Romain Levasseur",
        "Ein Jahr im Zeichen der Zinnmedaille Arts-Sciences-Lettres, des Großen Preises des GAB-Salons und des Preises der Stadt Villefranche-sur-Saône."
      ],
      [
        "presse-patriote-2026",
        "2026",
        "2026: ein Jahr der Anerkennung für den Bildhauer David-Romain Levasseur",
        "Ein Rückblick auf fast dreißig Jahre künstlerischen Schaffens und die Auszeichnungen, die ein neues Kapitel im Werdegang des Künstlers markieren."
      ],
      [
        "presse-aix-2026",
        "7. OKTOBER 2026",
        "Zeitgenössische Kunst zu Gast im Casino Grand Cercle",
        "Vorstellung der Gruppenausstellung in Aix-les-Bains vom 8. bis 15. Oktober 2026 mit Skulpturen von David-Romain Levasseur."
      ],
      [
        "presse-jna-2026",
        "2026",
        "Ein Skulpturenparcours unter freiem Himmel zu den nationalen Künstlertagen",
        "Skulpturen im Freien entdecken: öffentliche Besichtigung in Guéreins am 3. und 4. Oktober 2026."
      ]
    ]
  },

  pl: {
    lien: "Powiększ artykuł →",
    articles: [
      [
        "presse-distinctions-2026",
        "27 PAŹDZIERNIKA 2026",
        "Trzy wyróżnienia, w tym jedno ogólnokrajowe, dla rzeźbiarza Davida-Romaina Levasseura",
        "Rok uhonorowany cynowym medalem Arts-Sciences-Lettres, Grand Prix Salonu GAB oraz Nagrodą Miasta Villefranche-sur-Saône."
      ],
      [
        "presse-patriote-2026",
        "2026",
        "2026: rok uznania dla rzeźbiarza Davida-Romaina Levasseura",
        "Spojrzenie na niemal trzydzieści lat twórczości oraz wyróżnienia otwierające nowy etap w drodze artystycznej twórcy."
      ],
      [
        "presse-aix-2026",
        "7 PAŹDZIERNIKA 2026",
        "Sztuka współczesna gości w kasynie Grand Cercle",
        "Prezentacja wystawy zbiorowej w Aix-les-Bains, która odbyła się od 8 do 15 października 2026 roku, z udziałem rzeźb Davida-Romaina Levasseura."
      ],
      [
        "presse-jna-2026",
        "2026",
        "Plenerowa trasa rzeźb z okazji Narodowych Dni Artystów",
        "Odkrywanie rzeźb na świeżym powietrzu w Guéreins podczas dni otwartych 3 i 4 października 2026 roku."
      ]
    ]
  },
es: {
    lien: "Ampliar el artículo →",
    articles: [
      [
        "presse-distinctions-2026",
        "27 DE OCTUBRE DE 2026",
        "Tres distinciones, incluida una nacional, para el escultor David-Romain Levasseur",
        "Un año marcado por la medalla de estaño Arts-Sciences-Lettres, el Gran Premio del Salón del GAB y el Premio de la Ciudad de Villefranche-sur-Saône."
      ],
      [
        "presse-patriote-2026",
        "2026",
        "2026, un año de reconocimientos para el escultor David-Romain Levasseur",
        "Una mirada a casi treinta años de creación y a las distinciones que marcan una nueva etapa en la trayectoria del artista."
      ],
      [
        "presse-aix-2026",
        "7 DE OCTUBRE DE 2026",
        "El arte contemporáneo llega al casino Grand Cercle",
        "Presentación de la exposición colectiva de Aix-les-Bains, celebrada del 8 al 15 de octubre de 2026, con esculturas de David-Romain Levasseur."
      ],
      [
        "presse-jna-2026",
        "2026",
        "Un recorrido de esculturas al aire libre para las Jornadas Nacionales de los Artistas",
        "Descubrimiento de las esculturas al aire libre en Guéreins durante la apertura al público los días 3 y 4 de octubre de 2026."
      ]
    ]
  },

  it: {
    lien: "Ingrandisci l’articolo →",
    articles: [
      [
        "presse-distinctions-2026",
        "27 OTTOBRE 2026",
        "Tre riconoscimenti, di cui uno nazionale, per lo scultore David-Romain Levasseur",
        "Un anno segnato dalla medaglia di stagno Arts-Sciences-Lettres, dal Gran Premio del Salone del GAB e dal Premio della Città di Villefranche-sur-Saône."
      ],
      [
        "presse-patriote-2026",
        "2026",
        "2026, un anno di riconoscimenti per lo scultore David-Romain Levasseur",
        "Uno sguardo a quasi trent’anni di creazione e ai riconoscimenti che segnano una nuova tappa nel percorso dell’artista."
      ],
      [
        "presse-aix-2026",
        "7 OTTOBRE 2026",
        "L’arte contemporanea arriva al casinò Grand Cercle",
        "Presentazione della mostra collettiva ad Aix-les-Bains, tenutasi dall’8 al 15 ottobre 2026, con le sculture di David-Romain Levasseur."
      ],
      [
        "presse-jna-2026",
        "2026",
        "Un percorso di sculture all’aperto per le Giornate nazionali degli artisti",
        "Alla scoperta delle sculture all’aperto a Guéreins durante l’apertura al pubblico del 3 e 4 ottobre 2026."
      ]
    ]
  },
  en: {
    lien: "View full-size article →",
    articles: [
      [
        "presse-distinctions-2026",
        "27 OCTOBER 2026",
        "Three honours, including a national distinction, for sculptor David-Romain Levasseur",
        "A year marked by the Arts-Sciences-Lettres pewter medal, the GAB Salon Grand Prize and the City of Villefranche-sur-Saône Award."
      ],
      [
        "presse-patriote-2026",
        "2026",
        "2026: a year of recognition for sculptor David-Romain Levasseur",
        "A look back at nearly thirty years of artistic creation and the honours marking a new chapter in the artist’s career."
      ],
      [
        "presse-aix-2026",
        "7 OCTOBER 2026",
        "Contemporary art comes to the Grand Cercle Casino",
        "Introducing the group exhibition in Aix-les-Bains, held from 8 to 15 October 2026, featuring sculptures by David-Romain Levasseur."
      ],
      [
        "presse-jna-2026",
        "2026",
        "An open-air sculpture trail for France’s National Artists’ Days",
        "Discovering sculptures outdoors in Guéreins during the public opening on 3 and 4 October 2026."
      ]
    ]
  }
};

const presse2026 =
  articlesPresse2026[langue] || articlesPresse2026.fr;

presse2026.articles.forEach(([id, date, titre, description]) => {
  const article = document.getElementById(id);
  if (!article) return;

  const elements = [
    [".presse-date", date],
    ["h4", titre],
    [".presse-description", description],
    [".presse-link", presse2026.lien]
  ];

  elements.forEach(([selecteur, texte]) => {
    const element = article.querySelector(selecteur);
    if (element) element.textContent = texte;
  });

  const image = article.querySelector("img");
  if (image) image.alt = titre;

  const lienImage = article.querySelector("a");
  if (lienImage) lienImage.setAttribute("aria-label", titre);
});
  localStorage.setItem("langueGalerie", langue);
  langueActuelle = langue;

  const t = traductions[langue];
  if (sceneActuelle === "toutes-oeuvres") {
  afficherToutesLesOeuvres();
}
document.getElementById("all-artworks-kicker").textContent =
  t.allArtworksKicker;

document.getElementById("all-artworks-title").textContent =
  t.allArtworksTitle;

document.getElementById("all-artworks-intro").textContent =
  t.allArtworksIntro;
  document.getElementById("back-from-all-artworks").textContent =
  "← " + t.retourArriere;

  console.log("TEST TIMELINE AR :", t.presseTimelineTitle1);
console.log("TEST HTML :", document.getElementById("presse-timeline-title-1"));
  console.log("LANGUE :", langue);
console.log("DATE 1 :", t.presseDate1);
console.log("DESC 1 :", t.presseDescription1);
console.log("LIEN 1 :", t.presseLink1);
console.log("TITRE 2 :", t.presseArticleTitle2);

  document.documentElement.lang = langue;

  document.querySelector('[data-page="accueil"]').textContent = t.accueil;
  document.querySelector('[data-page="galerie"]').textContent = t.oeuvres;
  document.querySelector('[data-page="toutes-oeuvres"]').textContent = t.toutesOeuvres;
  document.querySelector('[data-page="artiste"]').textContent = t.artiste;
  document.querySelector('[data-page="demarche"]').textContent = t.demarche;
  document.querySelector('[data-page="atelier"]').textContent = t.atelier;
  const navExpositions = document.querySelector('[data-page="expositions"]');

if (navExpositions && t.expositions) {
  navExpositions.textContent = t.expositions;
}
  document.querySelector('[data-page="presse"]').textContent = t.presse;
  document.querySelector('[data-page="contact"]').textContent = t.contact;

  document.querySelector("#scene-facade .kicker").textContent =
    t.galerieVirtuelle;

  document.querySelector("#scene-facade .artist-role").textContent =
    t.sculpteur;

  document.getElementById("enter-button").textContent =
    t.entree;
/* BIENVENUE */

document.querySelector("#scene-welcome .kicker").textContent =
  t.bienvenueKicker;

document.querySelector("#scene-welcome h2").textContent =
  t.bienvenueTitre;

document.querySelector("#scene-welcome .intro-text").textContent =
  t.bienvenueTexte;

document.getElementById("threshold-button").textContent =
  t.passerSeuil;


/* VESTIBULE */

document.querySelector("#scene-vestibule .kicker").textContent =
  t.vestibuleKicker;

document.querySelector("#scene-vestibule h2").textContent =
  t.choisirUnivers;

document.querySelector('[data-universe="personnages"] span').textContent =
  t.personnages;

document.querySelector('[data-universe="coeurs"] span').textContent =
  t.coeurs;

document.querySelector('[data-universe="symboliques"] span').textContent =
  t.symboliques;

document.querySelector('[data-universe="monumentales"] span').textContent =
  t.monumentales;

document.querySelector('[data-universe="nature"] span').textContent =
  t.nature;

document.getElementById("back-to-facade").textContent =
  t.retourEntree;


/* UNIVERS */

document.querySelector("#scene-universe .kicker").textContent =
  t.universKicker;

document.getElementById("back-to-vestibule").textContent =
  t.retourVestibule;

const scrollHint = document.querySelector("#scene-universe .scroll-hint");

if (scrollHint) {
  scrollHint.innerHTML = `<span>↓</span>${t.decouvrirOeuvres}`;
}
/* FICHE ŒUVRE */

document.querySelector("#scene-artwork .kicker").textContent =
  t.oeuvreKicker;

document.getElementById("back-to-universe").textContent =
  "← " + t.retourUnivers;

document.getElementById("artwork-contact").textContent =
  t.demandeInformation;
  /* EXPOSITIONS */
const expositionsBackButton = document.querySelector(
  "#page-expositions .page-back-button"
);

if (expositionsBackButton) {
  expositionsBackButton.textContent = "← " + t.retourArriere;
}
document.querySelectorAll(".page-back-button").forEach(button => {
  button.textContent = "← " + t.retourArriere;
});
const expositionsKickerEl = document.getElementById("expositions-kicker");
const expositionsTitleEl = document.getElementById("expositions-title");
const expositionsTextEl = document.getElementById("expositions-text");

if (expositionsKickerEl) {
  expositionsKickerEl.textContent = t.expositionsKicker;
}

if (expositionsTitleEl) {
  expositionsTitleEl.textContent = t.expositionsTitle;
}

if (expositionsTextEl) {
  expositionsTextEl.textContent = t.expositionsText;
}

const expositionItems = document.querySelectorAll(
  "#page-expositions .exposition-item"
);

if (Array.isArray(t.expositionsItems)) {
  expositionItems.forEach((item, index) => {
    const data = t.expositionsItems[index];

    if (!data) return;

    const title = item.querySelector("h3");
    const text = item.querySelector("p");

    if (title) {
      title.textContent = data[0];
    }

    if (text) {
      text.textContent = data[1];
    }
  });
}

  /* PAGE ARTISTE */

document.getElementById("artist-kicker").textContent =
  t.artistKicker;

document.getElementById("artist-intro").innerHTML =
  t.artistIntro;

document.getElementById("artist-heading").textContent =
  t.artistHeading;

document.getElementById("artist-text-1").textContent =
  t.artistText1;

document.getElementById("artist-text-2").textContent =
  t.artistText2;
/* PAGE DEMARCHE */

document.getElementById("demarche-kicker").textContent =
  t.demarcheKicker;

document.getElementById("demarche-title").textContent =
  t.demarcheTitle;

document.getElementById("demarche-text-1").textContent =
  t.demarcheText1;

document.getElementById("demarche-text-2").textContent =
  t.demarcheText2;

document.getElementById("demarche-text-3").textContent =
  t.demarcheText3;

document.getElementById("geste-kicker").textContent =
  t.gesteKicker;

document.getElementById("geste-title").textContent =
  t.gesteTitle;

document.getElementById("geste-text-1").textContent =
  t.gesteText1;

document.getElementById("geste-text-2").textContent =
  t.gesteText2;

document.getElementById("geste-text-3").textContent =
  t.gesteText3;

document.getElementById("geste-quote").textContent =
  t.gesteQuote;

document.getElementById("geste-text-4").textContent =
  t.gesteText4;

document.getElementById("geste-ending").innerHTML =
  t.gesteEnding;
  /* PAGE ATELIER */

document.getElementById("atelier-kicker").textContent =
  t.atelierKicker;

document.getElementById("atelier-title").textContent =
  t.atelierTitle;

document.getElementById("atelier-text-1").textContent =
  t.atelierText1;

document.getElementById("atelier-text-2").textContent =
  t.atelierText2;

document.getElementById("atelier-caption").textContent =
  t.atelierCaption;

document.getElementById("atelier-video-title").textContent =
  t.atelierVideoTitle;
  /* PAGE PRESSE */

document.getElementById("presse-kicker").textContent =
  t.presseKicker;

document.getElementById("presse-title").textContent =
  t.presseTitle;

document.getElementById("presse-text-1").textContent =
  t.presseText1;

document.getElementById("presse-text-2").textContent =
  t.presseText2;

  /* PRESSE — TRADUCTIONS SÉCURISÉES */

function setPresseText(id, value) {
  const element = document.getElementById(id);
  if (element && value !== undefined) {
    element.textContent = value;
  }
}

setPresseText("presse-2025-book-title", t.presse2025BookTitle);
setPresseText("presse-2025-book-text", t.presse2025BookText);

setPresseText("presse-artmajeur-text", t.presseArtmajeurText);
setPresseText("presse-saatchi-text", t.presseSaatchiText);

setPresseText("presse-akoun-title", t.presseAkounTitle);
setPresseText("presse-akoun-text", t.presseAkounText);

setPresseText("presse-asl-title", t.presseAslTitle);
setPresseText("presse-asl-text", t.presseAslText);
/* PRIX DU GAB — 2026 */

const prixGab2026 = {
  ru: [
    "Гран-при Салона Groupement des Artistes du Beaujolais",
    "Награда за совокупность произведений, представленных на 85-м Салоне в зале Salle des Échevins в Villefranche-sur-Saône.",
    "Премия города Villefranche-sur-Saône",
    "Награда присуждена скульптуре « Le Gardien du Cœur » («Хранитель сердца») на 85-м Салоне Groupement des Artistes du Beaujolais."
  ],

  ar: [
    "الجائزة الكبرى لصالون تجمّع فناني بوجوليه",
    "جائزة مُنحت عن مجمل الأعمال المعروضة في الدورة الخامسة والثمانين للصالون، في قاعة الإيشڤان بمدينة فيلفرانش سور سون.",
    "جائزة مدينة فيلفرانش سور سون",
    "جائزة مُنحت لمنحوتة « Le Gardien du Cœur » (حارس القلب) خلال الدورة الخامسة والثمانين لصالون تجمّع فناني بوجوليه."
  ],
   zh: [
    "Groupement des Artistes du Beaujolais 艺术沙龙大奖",
    "在 Villefranche-sur-Saône 的 Salle des Échevins 举办的第85届艺术沙龙上，艺术家凭全部参展作品获此大奖。",
    "Villefranche-sur-Saône 市奖",
    "雕塑《Le Gardien du Cœur》（心之守护者）在第85届 Groupement des Artistes du Beaujolais 艺术沙龙上荣获此奖。"
  ],

  ja: [
    "Groupement des Artistes du Beaujolais サロン・グランプリ",
    "Villefranche-sur-Saône の Salle des Échevins で開催された第85回サロンで、出展作品全体に対して授与された賞。",
    "Villefranche-sur-Saône 市賞",
    "第85回 Groupement des Artistes du Beaujolais サロンで、彫刻《Le Gardien du Cœur》（心の守護者）に授与された賞。"
  ],
  de: [
    "Großer Preis des Salons des Groupement des Artistes du Beaujolais",
    "Auszeichnung für die Gesamtheit der beim 85. Salon ausgestellten Werke in der Salle des Échevins in Villefranche-sur-Saône.",
    "Preis der Stadt Villefranche-sur-Saône",
    "Verliehen an die Skulptur „Le Gardien du Cœur“ (Der Hüter des Herzens) beim 85. Salon des Groupement des Artistes du Beaujolais."
  ],

  pl: [
    "Grand Prix Salonu Groupement des Artistes du Beaujolais",
    "Nagroda za ogół prac zaprezentowanych podczas 85. Salonu w Salle des Échevins w Villefranche-sur-Saône.",
    "Nagroda Miasta Villefranche-sur-Saône",
    "Nagroda przyznana rzeźbie „Le Gardien du Cœur” (Strażnik serca) podczas 85. Salonu Groupement des Artistes du Beaujolais."
  ],
  es: [
    "Gran Premio del Salón del Groupement des Artistes du Beaujolais",
    "Premio otorgado por el conjunto de las obras presentadas en el 85.º Salón, celebrado en la sala de los Échevins de Villefranche-sur-Saône.",
    "Premio de la Ciudad de Villefranche-sur-Saône",
    "Premio otorgado a la escultura « Le Gardien du Cœur » (El guardián del corazón) en el 85.º Salón del Groupement des Artistes du Beaujolais."
  ],

  it: [
    "Gran Premio del Salone del Groupement des Artistes du Beaujolais",
    "Premio assegnato per l’insieme delle opere presentate all’85º Salone, presso la Salle des Échevins di Villefranche-sur-Saône.",
    "Premio della Città di Villefranche-sur-Saône",
    "Premio assegnato alla scultura « Le Gardien du Cœur » (Il guardiano del cuore) all’85º Salone del Groupement des Artistes du Beaujolais."
  ],
  fr: [
    "Grand Prix du Salon du Groupement des Artistes du Beaujolais",
    "Prix décerné pour l’ensemble des œuvres présentées au 85e Salon, salle des Échevins à Villefranche-sur-Saône.",
    "Prix de la Ville de Villefranche-sur-Saône",
    "Prix attribué à la sculpture « Le Gardien du Cœur » lors du 85e Salon du Groupement des Artistes du Beaujolais."
  ],

  en: [
    "Grand Prize of the Groupement des Artistes du Beaujolais Salon",
    "Awarded for the full selection of works exhibited at the 85th Salon, held at the Salle des Échevins in Villefranche-sur-Saône.",
    "City of Villefranche-sur-Saône Award",
    "Awarded to the sculpture “Le Gardien du Cœur” (The Guardian of the Heart) at the 85th Groupement des Artistes du Beaujolais Salon."
  ]
};

const textesPrixGab = prixGab2026[langue] || prixGab2026.fr;

[
  "presse-gab-grand-prix-title",
  "presse-gab-grand-prix-text",
  "presse-villefranche-2026-title",
  "presse-villefranche-2026-text"
].forEach((id, index) => {
  setPresseText(id, textesPrixGab[index]);
});
setPresseText("presse-jna-title", t.presseJnaTitle);
setPresseText("presse-jna-text", t.presseJnaText);

setPresseText("presse-sculpnature-text", t.presseSculpnatureText);

setPresseText("presse-reportages-kicker", t.presseReportagesKicker);
setPresseText("presse-reportages-title", t.presseReportagesTitle);

setPresseText("presse-publications-kicker", t.pressePublicationsKicker);
setPresseText("presse-publications-title", t.pressePublicationsTitle);

setPresseText("presse-parcours-kicker", t.presseParcoursKicker);
setPresseText("presse-parcours-title", t.presseParcoursTitle);
/* NOUVELLES CARTES PRESSE */

setPresseText("presse-metal-flash-title", t.presseMetalFlashTitle);
setPresseText("presse-metal-flash-media", t.presseMetalFlashMedia);
setPresseText("presse-metal-flash-description", t.presseMetalFlashDescription);

setPresseText("presse-patriote-title", t.pressePatrioteTitle);
setPresseText("presse-patriote-media", t.pressePatrioteMedia);
setPresseText("presse-patriote-description", t.pressePatrioteDescription);

setPresseText("presse-salon-automne-title", t.presseSalonAutomneTitle);
setPresseText("presse-salon-automne-media", t.presseSalonAutomneMedia);
setPresseText("presse-salon-automne-description", t.presseSalonAutomneDescription);
/* CATALOGUE ART ALP */

setPresseText("presse-catalogue-title", t.presseCatalogueTitle);

document.getElementById("presse-catalogue-media").textContent =
  t.presseCatalogueMedia;

document.getElementById("presse-catalogue-description").textContent =
  t.presseCatalogueDescription;

document.getElementById("presse-catalogue-link").textContent =
  t.presseCatalogueLink;
  /* ARTICLES DE PRESSE */

document.getElementById("presse-date-1").textContent =
  t.presseDate1;
document.getElementById("presse-article-title-1").textContent =
  t.presseArticleTitle1;
document.getElementById("presse-description-1").textContent =
  t.presseDescription1;
document.getElementById("presse-link-1").textContent =
  t.presseLink1;

document.getElementById("presse-date-2").textContent =
  t.presseDate2;
document.getElementById("presse-article-title-2").textContent =
  t.presseArticleTitle2;
document.getElementById("presse-description-2").textContent =
  t.presseDescription2;
document.getElementById("presse-link-2").textContent =
  t.presseLink2;

document.getElementById("presse-date-3").textContent =
  t.presseDate3;
document.getElementById("presse-article-title-3").textContent =
  t.presseArticleTitle3;
document.getElementById("presse-description-3").textContent =
  t.presseDescription3;
document.getElementById("presse-link-3").textContent =
  t.presseLink3;

document.getElementById("presse-date-4").textContent =
  t.presseDate4;
document.getElementById("presse-article-title-4").textContent =
  t.presseArticleTitle4;
document.getElementById("presse-description-4").textContent =
  t.presseDescription4;
document.getElementById("presse-link-4").textContent =
  t.presseLink4;

  /* CHRONOLOGIE PRESSE */

for (let i = 1; i <= 20; i++) {

  const titre = document.getElementById(`presse-timeline-title-${i}`);
  const texte = document.getElementById(`presse-timeline-text-${i}`);

  if (titre && t[`presseTimelineTitle${i}`]) {
    titre.textContent = t[`presseTimelineTitle${i}`];
  }

  if (texte && t[`presseTimelineText${i}`]) {
    texte.textContent = t[`presseTimelineText${i}`];
  }
}

/* PAGE CONTACT */

document.getElementById("contact-kicker").textContent =
  t.contactKicker;

document.getElementById("contact-title").textContent =
  t.contactTitle;

document.getElementById("contact-text").textContent =
  t.contactText;

document.getElementById("contact-label-artiste").textContent =
  t.contactLabelArtiste;

document.getElementById("contact-label-email").textContent =
  t.contactLabelEmail;

document.getElementById("contact-label-telephone").textContent =
  t.contactLabelTelephone;

document.getElementById("contact-label-reseaux").textContent =
  t.contactLabelReseaux;

document.getElementById("contact-label-professionnel").textContent =
  t.contactLabelProfessionnel;

  document.getElementById("gallery-design-title").textContent =
  t.galleryDesignTitle;

document.getElementById("gallery-design-text").innerHTML =
  t.galleryDesignText;

/* ACTUALISE L'UNIVERS OUVERT */

if (universActuel) {
  const dataUnivers =
    (universeData[langueActuelle] || universeData.fr)[universActuel];

  if (dataUnivers) {
    universeTitle.textContent = dataUnivers.title;
    universeSubtitle.textContent = dataUnivers.subtitle;
  }

  afficherOeuvresUnivers(universActuel);
}
  /* ACTUALISE L'ŒUVRE OUVERTE */

if (oeuvreActuelle) {
  afficherFicheOeuvre(oeuvreActuelle);
}
  langFr.classList.toggle("is-active", langue === "fr");
  langEn.classList.toggle("is-active", langue === "en");
}

langFr.addEventListener("click", () => {
  appliquerLangue("fr");
});

langEn.addEventListener("click", () => {
  appliquerLangue("en");
});
document.querySelectorAll("#language-menu [data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    const langue = button.dataset.lang;

    appliquerLangue(langue);
    languageMenu.classList.remove("is-open");
  });
});


/* MENU DES LANGUES SUPPLÉMENTAIRES */

langMore.addEventListener("click", (e) => {
  e.stopPropagation();
  languageMenu.classList.toggle("is-open");
});

document.addEventListener("click", (e) => {
  if (!languageMenu.contains(e.target) && e.target !== langMore) {
    languageMenu.classList.remove("is-open");
  }
});


/* ---------------------------------------------------------
  /* ---------------------------------------------------------
   DÉMARRAGE
   --------------------------------------------------------- */

initialiseImages();
chargerCatalogue().then(async () => {
  const hereButton = document.querySelector('[data-universe="here-to-love"]');
  if (hereButton) hereButton.hidden = false;
  // Accès direct à un univers depuis un lien partagé.
  const universDemande = new URLSearchParams(window.location.search).get("univers");
  if (!oeuvreDemandee && universDemande &&
      Object.prototype.hasOwnProperty.call(categoriesUnivers, universDemande)) {
    const data = (universeData[langueActuelle] || universeData.fr)[universDemande];
    if (data && !busy) {
      busy = true;
      try {
        universeTitle.textContent = data.title;
        universeSubtitle.textContent = data.subtitle;
        afficherOeuvresUnivers(universDemande);
        await fadeTo("universe");
      } finally {
        busy = false;
      }
    }
    return;
  }
  if (!oeuvreDemandee) return;

  // Recherche l'œuvre correspondant à l'identifiant dans l'URL
  let oeuvreTrouvee = null;

  for (const [univers, oeuvres] of Object.entries(catalogueOeuvres)) {
    const trouvee = oeuvres.find(oeuvre => oeuvre.id === oeuvreDemandee);

    if (trouvee) {
      oeuvreTrouvee = trouvee;
      universActuel = Object.keys(categoriesUnivers).find(key => categoriesUnivers[key] === univers) || univers;
      break;
    }
  }

  if (oeuvreTrouvee) {
  afficherFicheOeuvre(oeuvreTrouvee);
  await fadeTo("artwork");
}
});

// LANGUE AUTOMATIQUE DU VISITEUR

const languesDisponibles = [
  "fr",
  "en",
  "es",
  "zh",
  "ja",
  "pl",
  "ru",
  "ar",
  "it",
  "de"
];

const langueMemorisee = localStorage.getItem("langueGalerie");

let langueDepart;

if (langueMemorisee && languesDisponibles.includes(langueMemorisee)) {

  langueDepart = langueMemorisee;

} else {

  const langueNavigateur =
    (navigator.language || "en")
      .toLowerCase()
      .split("-")[0];

  langueDepart = languesDisponibles.includes(langueNavigateur)
    ? langueNavigateur
    : "en";
}

appliquerLangue(langueDepart);


});