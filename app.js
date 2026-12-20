"use strict";

const perfumes = [
  {
    id: "luce-di-serra",
    name: "Luce di Serra",
    brand: "Atelier Sera",
    family: "Agrumata",
    mood: ["energia", "leggerezza"],
    occasions: ["quotidiano", "lavoro"],
    notes: ["bergamotto", "tè verde", "cedro"],
    top: ["bergamotto", "limone"],
    heart: ["tè verde", "neroli"],
    base: ["cedro", "muschio"],
    ingredients: ["bergamotto", "limone", "tè verde", "neroli", "cedro", "muschio"],
    tone: "sage",
    description: "Un’apertura luminosa e verde, pensata per accompagnare le giornate con leggerezza.",
    rationale: "Le note agrumate e verdi si accordano con la tua ricerca di energia e leggerezza."
  },
  {
    id: "petalo-quieto",
    name: "Petalo Quieto",
    brand: "Casa Lieve",
    family: "Floreale",
    mood: ["calma", "romanticismo"],
    occasions: ["quotidiano", "relax", "speciale"],
    notes: ["rosa", "iris", "muschio"],
    top: ["pera", "rosa"],
    heart: ["iris", "peonia"],
    base: ["muschio", "legno di sandalo"],
    ingredients: ["pera", "rosa", "iris", "peonia", "muschio", "legno di sandalo"],
    tone: "rose",
    description: "Petali morbidi e legni delicati per un’atmosfera raccolta e gentile.",
    rationale: "Il profilo floreale morbido si abbina alla calma o al romanticismo che hai selezionato."
  },
  {
    id: "carta-dambra",
    name: "Carta d’Ambra",
    brand: "Studio Olfattivo",
    family: "Ambrata",
    mood: ["sicurezza", "romanticismo"],
    occasions: ["serata", "speciale"],
    notes: ["vaniglia", "ambra", "fava tonka"],
    top: ["mandarino", "pepe rosa"],
    heart: ["ambra", "gelsomino"],
    base: ["vaniglia", "fava tonka", "benzoino"],
    ingredients: ["mandarino", "pepe rosa", "ambra", "gelsomino", "vaniglia", "fava tonka", "benzoino"],
    tone: "amber",
    description: "Una scia calda e avvolgente, con un cuore morbido e una chiusura dolce.",
    rationale: "Le note calde e avvolgenti richiamano l’atmosfera serale che cerchi."
  },
  {
    id: "marea-chiara",
    name: "Marea Chiara",
    brand: "Atelier Sera",
    family: "Acquatica",
    mood: ["leggerezza", "calma"],
    occasions: ["quotidiano", "lavoro", "relax"],
    notes: ["sale marino", "fico", "legni chiari"],
    top: ["accordo marino", "lime"],
    heart: ["fico", "foglia di violetta"],
    base: ["legni chiari", "muschio"],
    ingredients: ["accordo marino", "lime", "fico", "foglia di violetta", "legni chiari", "muschio"],
    tone: "blue",
    description: "Accordi ariosi e verdi che evocano una passeggiata vicino al mare.",
    rationale: "L’accordo arioso e le note verdi si accordano con la tua preferenza per la leggerezza."
  },
  {
    id: "nube-di-cotone",
    name: "Nube di Cotone",
    brand: "Casa Lieve",
    family: "Muschio",
    mood: ["calma", "sicurezza"],
    occasions: ["quotidiano", "relax"],
    notes: ["iris", "muschio", "mandorla"],
    top: ["mandorla", "eliotropio"],
    heart: ["iris", "fiori bianchi"],
    base: ["muschio", "vaniglia"],
    ingredients: ["mandorla", "eliotropio", "iris", "fiori bianchi", "muschio", "vaniglia"],
    tone: "lilac",
    description: "Una composizione soffice e discreta, con sfumature poudré e cremose.",
    rationale: "La composizione soffice può essere una buona ispirazione per una sensazione di calma."
  },
  {
    id: "vento-verde",
    name: "Vento Verde",
    brand: "Giardino Comune",
    family: "Aromatica",
    mood: ["energia", "sicurezza"],
    occasions: ["quotidiano", "lavoro", "serata"],
    notes: ["basilico", "salvia", "vetiver"],
    top: ["basilico", "pompelmo"],
    heart: ["salvia", "lavanda"],
    base: ["vetiver", "cedro"],
    ingredients: ["basilico", "pompelmo", "salvia", "lavanda", "vetiver", "cedro"],
    tone: "sage",
    description: "Erbe aromatiche e legni asciutti per un carattere nitido e deciso.",
    rationale: "Le note aromatiche e legnose accompagnano la tua ricerca di energia o sicurezza."
  },
  {
    id: "notte-di-cedro",
    name: "Notte di Cedro",
    brand: "Studio Olfattivo",
    family: "Legnosa",
    mood: ["sicurezza", "calma"],
    occasions: ["serata", "speciale", "lavoro"],
    notes: ["cedro", "incenso", "pepe nero"],
    top: ["pepe nero", "cardamomo"],
    heart: ["incenso", "cipresso"],
    base: ["cedro", "vetiver", "ambra"],
    ingredients: ["pepe nero", "cardamomo", "incenso", "cipresso", "cedro", "vetiver", "ambra"],
    tone: "sand",
    description: "Legni e resine dal tono contemplativo, con una presenza elegante.",
    rationale: "Le note legnose e resinose si sposano con un’occasione serale o speciale."
  },
  {
    id: "giardino-di-pioggia",
    name: "Giardino di Pioggia",
    brand: "Giardino Comune",
    family: "Verde",
    mood: ["calma", "leggerezza"],
    occasions: ["quotidiano", "relax"],
    notes: ["foglia di fico", "gelsomino", "muschio"],
    top: ["foglia di fico", "petitgrain"],
    heart: ["gelsomino", "tè bianco"],
    base: ["muschio", "legno di cedro"],
    ingredients: ["foglia di fico", "petitgrain", "gelsomino", "tè bianco", "muschio", "legno di cedro"],
    tone: "blue",
    description: "Verde, trasparente e delicato: come l’aria dopo un acquazzone estivo.",
    rationale: "Gli accordi verdi e trasparenti sono in linea con la calma e la leggerezza che cerchi."
  },
  {
    id: "rosa-di-mezzanotte",
    name: "Rosa di Mezzanotte",
    brand: "Casa Lieve",
    family: "Floreale ambrata",
    mood: ["romanticismo", "sicurezza"],
    occasions: ["serata", "speciale"],
    notes: ["rosa", "zafferano", "vaniglia"],
    top: ["zafferano", "ribes nero"],
    heart: ["rosa", "geranio"],
    base: ["vaniglia", "patchouli", "ambra"],
    ingredients: ["zafferano", "ribes nero", "rosa", "geranio", "vaniglia", "patchouli", "ambra"],
    tone: "rose",
    description: "Una rosa intensa con accenti speziati e una base calda.",
    rationale: "Il cuore floreale e la base calda richiamano l’atmosfera romantica che hai scelto."
  }
];

const moodLabels = {
  calma: "calma",
  energia: "energia",
  sicurezza: "sicurezza",
  romanticismo: "romanticismo",
  leggerezza: "leggerezza"
};

const occasionLabels = {
  quotidiano: "tutti i giorni",
  lavoro: "lavoro",
  serata: "serata",
  relax: "relax",
  speciale: "occasione speciale"
};

const STORAGE_KEY = "fragranza-collection-v1";
const state = {
  view: "discover",
  mood: "",
  occasion: "",
  ingredient: "",
  avoid: "",
  search: "",
  collectionFilter: "all",
  collection: loadCollection()
};

const discoverView = document.querySelector("#discover-view");
const collectionView = document.querySelector("#collection-view");
const perfumeGrid = document.querySelector("#perfume-grid");
const collectionGrid = document.querySelector("#collection-grid");
const emptyState = document.querySelector("#empty-state");
const collectionEmpty = document.querySelector("#collection-empty");
const resultsSummary = document.querySelector("#results-summary");
const collectionCount = document.querySelector("#collection-count");
const detailDialog = document.querySelector("#detail-dialog");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector("#toast");
let toastTimer;

function loadCollection() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    return Object.fromEntries(
      Object.entries(saved).filter(([, status]) => status === "owned" || status === "wishlist")
    );
  } catch (error) {
    console.warn("La collezione salvata non è leggibile; ne viene usata una vuota.", error);
    return {};
  }
}

function saveCollection() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.collection));
  } catch (error) {
    console.error("Impossibile salvare la collezione nel browser.", error);
    showToast("Non è stato possibile salvare: controlla lo spazio disponibile nel browser.");
  }
}

function normalize(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("it")
    .trim();
}

function splitTerms(value) {
  return normalize(value)
    .split(/[,;]+/)
    .map((term) => term.trim())
    .filter(Boolean);
}

function getMatchScore(perfume) {
  let score = 0;
  if (state.mood && perfume.mood.includes(state.mood)) score += 3;
  if (state.occasion && perfume.occasions.includes(state.occasion)) score += 2;
  const ingredient = normalize(state.ingredient);
  if (ingredient && perfume.notes.some((note) => normalize(note).includes(ingredient))) score += 1;
  return score;
}

function matchesFilters(perfume) {
  const search = normalize(state.search);
  const ingredient = normalize(state.ingredient);
  const searchable = normalize([
    perfume.name,
    perfume.brand,
    perfume.family,
    perfume.description,
    ...perfume.notes,
    ...perfume.ingredients
  ].join(" "));

  if (search && !searchable.includes(search)) return false;
  if (ingredient && !searchable.includes(ingredient)) return false;
  if (state.occasion && !perfume.occasions.includes(state.occasion)) return false;

  const excludedTerms = splitTerms(state.avoid);
  const declaredIngredients = perfume.ingredients.map(normalize);
  if (excludedTerms.some((term) => declaredIngredients.some((name) => name.includes(term)))) return false;

  return true;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function renderCard(perfume, options = {}) {
  const status = state.collection[perfume.id];
  const isCollection = options.isCollection === true;
  const score = getMatchScore(perfume);
  const matchLabel = score > 0 && !isCollection
    ? `<span class="match-pill">In sintonia</span>`
    : "";
  const notes = perfume.notes.slice(0, 3)
    .map((note) => `<span>${escapeHtml(note)}</span>`)
    .join("");
  const collectionLabel = status === "owned" ? "Nella collezione" : "Da provare";
  const primaryAction = status
    ? `<button class="button button-dark is-saved" type="button" data-action="remove" data-id="${perfume.id}">Salvato · rimuovi</button>`
    : `<button class="button button-dark" type="button" data-action="wishlist" data-id="${perfume.id}">♡ Da provare</button>`;
  const ownedAction = status === "owned"
    ? `<button class="button button-light" type="button" data-action="remove" data-id="${perfume.id}">Posseduto ✓</button>`
    : `<button class="button button-light" type="button" data-action="owned" data-id="${perfume.id}">Ce l’ho</button>`;
  const cardDescription = isCollection
    ? `${collectionLabel} · ${perfume.description}`
    : perfume.description;

  return `
    <article class="perfume-card">
      <div class="card-art tone-${perfume.tone}" aria-hidden="true">
        ${matchLabel}
        <div class="mini-bottle"><span>${escapeHtml(perfume.family)}</span></div>
      </div>
      <div class="card-content">
        <p class="card-brand">${escapeHtml(perfume.brand)}</p>
        <div class="card-title-row">
          <h3 class="card-title">${escapeHtml(perfume.name)}</h3>
          <span class="family-label">${escapeHtml(perfume.family)}</span>
        </div>
        <p class="card-description">${escapeHtml(cardDescription)}</p>
        <div class="note-list" aria-label="Note principali">${notes}</div>
        <div class="card-actions">
          ${primaryAction}
          ${ownedAction}
          <button class="details-link" type="button" data-action="details" data-id="${perfume.id}">Dettagli</button>
        </div>
      </div>
    </article>
  `;
}

function renderDiscover() {
  const results = perfumes
    .filter(matchesFilters)
    .sort((first, second) => getMatchScore(second) - getMatchScore(first));
  perfumeGrid.innerHTML = results.map((perfume) => renderCard(perfume)).join("");
  emptyState.classList.toggle("hidden", results.length > 0);

  const hasPreferences = Boolean(state.mood || state.occasion || state.ingredient || state.avoid || state.search);
  resultsSummary.textContent = `${results.length} ${results.length === 1 ? "fragranza trovata" : "fragranze trovate"}`
    + (hasPreferences ? " · selezione aggiornata in base ai tuoi filtri" : " · catalogo dimostrativo");
  document.querySelector("#results-eyebrow").textContent = state.mood
    ? `Ispirazioni per ${moodLabels[state.mood]}`
    : "Una selezione per te";
}

function renderCollection() {
  const items = perfumes.filter((perfume) => {
    const status = state.collection[perfume.id];
    if (!status) return false;
    return state.collectionFilter === "all" || status === state.collectionFilter;
  });
  collectionGrid.innerHTML = items.map((perfume) => renderCard(perfume, { isCollection: true })).join("");
  collectionGrid.classList.toggle("hidden", items.length === 0);
  collectionEmpty.classList.toggle("hidden", items.length > 0);
  collectionCount.textContent = String(Object.keys(state.collection).length);
}

function render() {
  const isDiscover = state.view === "discover";
  discoverView.classList.toggle("hidden", !isDiscover);
  collectionView.classList.toggle("hidden", isDiscover);
  collectionCount.textContent = String(Object.keys(state.collection).length);
  document.querySelectorAll(".nav-link").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === state.view);
  });
  if (isDiscover) renderDiscover();
  else renderCollection();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function setCollectionStatus(id, status) {
  const perfume = perfumes.find((item) => item.id === id);
  if (!perfume) return;

  if (state.collection[id] === status) {
    delete state.collection[id];
    showToast(`${perfume.name} rimosso dalla collezione.`);
  } else {
    state.collection[id] = status;
    showToast(status === "owned"
      ? `${perfume.name} aggiunto ai profumi che possiedi.`
      : `${perfume.name} salvato tra quelli da provare.`);
  }
  saveCollection();
  render();

  if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
    navigator.serviceWorker.register("./service-worker.js")
      .catch((error) => console.warn("La modalità offline non è disponibile.", error));
  }
}

function renderDetails(id) {
  const perfume = perfumes.find((item) => item.id === id);
  if (!perfume) return;
  const status = state.collection[id];
  const statusText = status === "owned"
    ? "È nella tua collezione."
    : status === "wishlist"
      ? "È nella tua lista “Da provare”."
      : "Non è ancora nella tua collezione.";

  dialogContent.innerHTML = `
    <div class="dialog-art tone-${perfume.tone}" aria-hidden="true">
      <div class="mini-bottle"><span>${escapeHtml(perfume.family)}</span></div>
    </div>
    <div class="dialog-body">
      <p class="card-brand">${escapeHtml(perfume.brand)} · ${escapeHtml(perfume.family)}</p>
      <h2 id="dialog-title">${escapeHtml(perfume.name)}</h2>
      <p class="dialog-description">${escapeHtml(perfume.description)}</p>
      <p class="dialog-description">${escapeHtml(perfume.rationale)}</p>
      <div class="detail-block">
        <h3>Piramide olfattiva · dati demo</h3>
        <p><strong>Testa:</strong> ${perfume.top.map(escapeHtml).join(", ")}<br>
        <strong>Cuore:</strong> ${perfume.heart.map(escapeHtml).join(", ")}<br>
        <strong>Fondo:</strong> ${perfume.base.map(escapeHtml).join(", ")}</p>
      </div>
      <div class="detail-block">
        <h3>Ingredienti dichiarati · dati demo</h3>
        <p>${perfume.ingredients.map(escapeHtml).join(", ")}</p>
      </div>
      <div class="detail-block">
        <h3>Occasioni suggerite</h3>
        <p>${perfume.occasions.map((occasion) => escapeHtml(occasionLabels[occasion])).join(", ")}</p>
      </div>
      <div class="detail-block">
        <h3>La tua collezione</h3>
        <p>${escapeHtml(statusText)}</p>
      </div>
      <p class="dialog-warning">
        Questo è un profumo inventato per la demo. Ingredienti e note non descrivono un prodotto reale
        e non sono una verifica di sicurezza o allergie.
      </p>
      <div class="card-actions">
        <button class="button button-dark" type="button" data-action="wishlist" data-id="${perfume.id}">♡ Da provare</button>
        <button class="button button-light" type="button" data-action="owned" data-id="${perfume.id}">Ce l’ho</button>
      </div>
    </div>
  `;
  detailDialog.showModal();
}

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    state.view = button.dataset.view;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.querySelector("#mood-choices").addEventListener("click", (event) => {
  const button = event.target.closest("[data-mood]");
  if (!button) return;
  state.mood = state.mood === button.dataset.mood ? "" : button.dataset.mood;
  document.querySelectorAll("[data-mood]").forEach((choice) => {
    choice.classList.toggle("is-selected", choice.dataset.mood === state.mood);
    choice.setAttribute("aria-pressed", String(choice.dataset.mood === state.mood));
  });
  renderDiscover();
});

document.querySelector("#occasion-filter").addEventListener("change", (event) => {
  state.occasion = event.target.value;
  renderDiscover();
});

document.querySelector("#ingredient-filter").addEventListener("input", (event) => {
  state.ingredient = event.target.value;
  renderDiscover();
});

document.querySelector("#avoid-filter").addEventListener("input", (event) => {
  state.avoid = event.target.value;
  renderDiscover();
});

document.querySelector("#catalog-search").addEventListener("input", (event) => {
  state.search = event.target.value;
  renderDiscover();
});

document.querySelector("#clear-filters").addEventListener("click", () => {
  state.mood = "";
  state.occasion = "";
  state.ingredient = "";
  state.avoid = "";
  state.search = "";
  document.querySelector("#occasion-filter").value = "";
  document.querySelector("#ingredient-filter").value = "";
  document.querySelector("#avoid-filter").value = "";
  document.querySelector("#catalog-search").value = "";
  document.querySelectorAll("[data-mood]").forEach((button) => {
    button.classList.remove("is-selected");
    button.setAttribute("aria-pressed", "false");
  });
  renderDiscover();
});

document.querySelectorAll(".collection-tab").forEach((button) => {
  button.addEventListener("click", () => {
    state.collectionFilter = button.dataset.collection;
    document.querySelectorAll(".collection-tab").forEach((tab) => {
      tab.classList.toggle("is-active", tab === button);
    });
    renderCollection();
  });
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === "details") {
    renderDetails(id);
    return;
  }
  if (action === "remove") {
    setCollectionStatus(id, "");
    return;
  }
  if (action === "owned" || action === "wishlist") {
    setCollectionStatus(id, action);
    if (detailDialog.open) {
      detailDialog.close();
    }
  }
});

document.querySelector(".dialog-close").addEventListener("click", () => detailDialog.close());
detailDialog.addEventListener("click", (event) => {
  if (event.target === detailDialog) detailDialog.close();
});

render();
