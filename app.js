const TOTAL_ROUNDS = 5;
const MAX_ROUND_SCORE = 5000;
const PLACES = [
  { name: "Kyoto, Japan", lat: 35.0116, lon: 135.7681 },
  { name: "Machu Picchu, Peru", lat: -13.1631, lon: -72.5450 },
  { name: "Reykjavik, Iceland", lat: 64.1466, lon: -21.9426 },
  { name: "Cape Town, South Africa", lat: -33.9249, lon: 18.4241 },
  { name: "Istanbul, Türkiye", lat: 41.0082, lon: 28.9784 },
  { name: "Petra, Jordan", lat: 30.3285, lon: 35.4444 },
  { name: "Sydney, Australia", lat: -33.8688, lon: 151.2093 },
  { name: "Banff, Canada", lat: 51.1784, lon: -115.5708 },
  { name: "Marrakech, Morocco", lat: 31.6295, lon: -7.9811 },
  { name: "Rio de Janeiro, Brazil", lat: -22.9068, lon: -43.1729 },
  { name: "Angkor Wat, Cambodia", lat: 13.4125, lon: 103.8670 },
  { name: "Barcelona, Spain", lat: 41.3874, lon: 2.1686 },
  { name: "Grand Canyon, United States", lat: 36.1069, lon: -112.1129 },
  { name: "Taj Mahal, India", lat: 27.1751, lon: 78.0421 },
  { name: "Venice, Italy", lat: 45.4408, lon: 12.3155 },
  { name: "Hạ Long Bay, Vietnam", lat: 20.9101, lon: 107.1839 },
  { name: "Cusco, Peru", lat: -13.5320, lon: -71.9675 },
  { name: "Paris, France", lat: 48.8566, lon: 2.3522 },
  { name: "Zanzibar, Tanzania", lat: -6.1659, lon: 39.2026 },
  { name: "Santorini, Greece", lat: 36.3932, lon: 25.4615 },
];
const PEOPLE = [
  { name: "Albert Einstein", wikiTitle: "Albert Einstein", fact: "He developed the theory of relativity and received the 1921 Nobel Prize in Physics." },
  { name: "Ada Lovelace", wikiTitle: "Ada Lovelace", fact: "Her notes on an early mechanical computer included what is often called the first published computer program." },
  { name: "Marie Curie", wikiTitle: "Marie Curie", fact: "She was the first woman to win a Nobel Prize, and the first person to win Nobel Prizes in two different sciences." },
  { name: "Nelson Mandela", wikiTitle: "Nelson Mandela", fact: "He became South Africa's first Black president after helping lead the movement to end apartheid." },
  { name: "Frida Kahlo", wikiTitle: "Frida Kahlo", fact: "The Mexican artist is celebrated for vivid paintings, especially her many self-portraits." },
  { name: "Leonardo da Vinci", wikiTitle: "Leonardo da Vinci", fact: "A Renaissance artist and inventor, he painted the Mona Lisa and The Last Supper." },
  { name: "Nikola Tesla", wikiTitle: "Nikola Tesla", fact: "His inventions and engineering work helped develop modern alternating-current electricity systems." },
  { name: "Vincent van Gogh", wikiTitle: "Vincent van Gogh", fact: "The Dutch painter created The Starry Night and more than 2,000 artworks." },
  { name: "Amelia Earhart", wikiTitle: "Amelia Earhart", fact: "She was the first woman to fly solo across the Atlantic Ocean." },
  { name: "Harriet Tubman", wikiTitle: "Harriet Tubman", fact: "She escaped slavery and later helped many others reach freedom through the Underground Railroad." },
  { name: "Mahatma Gandhi", wikiTitle: "Mahatma Gandhi", fact: "He became a leading figure in India's independence movement through nonviolent protest." },
  { name: "Charlie Chaplin", wikiTitle: "Charlie Chaplin", fact: "The silent-film star became famous worldwide for his character, the Tramp." },
  { name: "Katherine Johnson", wikiTitle: "Katherine Johnson", fact: "Her mathematics helped NASA calculate trajectories for early crewed spaceflights." },
  { name: "Martin Luther King Jr.", wikiTitle: "Martin Luther King Jr.", fact: "The American civil-rights leader received the 1964 Nobel Peace Prize." },
  { name: "Rosa Parks", wikiTitle: "Rosa Parks", fact: "Her refusal to give up her bus seat helped spark the Montgomery bus boycott." },
  { name: "Anne Frank", wikiTitle: "Anne Frank", fact: "Her diary describes life in hiding during the Nazi occupation of the Netherlands." },
  { name: "Charles Darwin", wikiTitle: "Charles Darwin", fact: "His theory of evolution by natural selection transformed the study of life." },
  { name: "Jane Austen", wikiTitle: "Jane Austen", fact: "The English novelist wrote Pride and Prejudice, Sense and Sensibility, and Emma." },
  { name: "Winston Churchill", wikiTitle: "Winston Churchill", fact: "He was Britain's prime minister for much of the Second World War." },
  { name: "William Shakespeare", wikiTitle: "William Shakespeare", fact: "The English playwright wrote Hamlet, Macbeth, Romeo and Juliet, and dozens more plays." },
];
const THINGS = [
  {
    name: "Coca-Cola bottle",
    wikiTitle: "Coca-Cola bottle",
    fact: "The familiar contour bottle was patented in 1915 and designed to be recognizable even in the dark.",
    labelRegion: { x: .29, y: .42, width: .42, height: .11 },
  },
  { name: "Rubik's Cube", wikiTitle: "Rubik's Cube", fact: "This 3D twisty puzzle was invented by Hungarian architect Ernő Rubik in 1974." },
  {
    name: "Polaroid SX-70",
    wikiTitle: "Polaroid SX-70",
    fact: "This folding instant camera went on sale in 1972 and could develop a photo without a separate film pack.",
  },
  { name: "Swiss Army knife", wikiTitle: "Swiss Army knife", fact: "The pocket multitool was first supplied to the Swiss Army in 1891." },
  {
    name: "Toaster",
    wikiTitle: "Toaster",
    fact: "The first electric pop-up toaster was introduced in 1926; early models toasted only one side at a time.",
    labelRegion: { x: .22, y: .37, width: .18, height: .06 },
  },
  {
    name: "Espresso machine",
    wikiTitle: "Espresso machine",
    fact: "Espresso machines force hot water through finely ground coffee under pressure.",
    labelRegion: { x: .37, y: .67, width: .2, height: .1 },
  },
  { name: "Typewriter", wikiTitle: "Typewriter", fact: "Most typewriters use keys to strike an inked ribbon against paper, printing one character at a time." },
  { name: "Vacuum cleaner", wikiTitle: "Vacuum cleaner", fact: "Early vacuum cleaners were large machines, but portable domestic models became common during the 20th century." },
  { name: "Phonograph", wikiTitle: "Phonograph", fact: "A phonograph records or plays sound using a needle that follows grooves in a rotating medium." },
  {
    name: "Coffee roaster",
    wikiTitle: "Coffee roaster",
    fact: "A coffee roaster heats green coffee beans, creating the flavor and aroma of roasted coffee.",
    labelRegion: { x: .42, y: .47, width: .24, height: .12 },
  },
];

const elements = {
  roundCounter: document.querySelector("#round-counter"),
  roundProgress: document.querySelector("#round-progress"),
  scorePill: document.querySelector("#score-pill"),
  totalScore: document.querySelector("#total-score"),
  themeToggle: document.querySelector("#theme-toggle"),
  themeToggleIcon: document.querySelector("#theme-toggle-icon"),
  themeToggleLabel: document.querySelector("#theme-toggle-label"),
  photoFrame: document.querySelector("#photo-frame"),
  photo: document.querySelector("#location-photo"),
  labelBlur: document.querySelector("#label-blur"),
  photoControls: document.querySelector("#photo-controls"),
  zoomIn: document.querySelector("#zoom-in"),
  zoomOut: document.querySelector("#zoom-out"),
  resetPhoto: document.querySelector("#reset-photo"),
  fallback: document.querySelector("#photo-fallback"),
  title: document.querySelector("#photo-title"),
  subtitle: document.querySelector("#photo-subtitle"),
  eyebrow: document.querySelector("#photo-eyebrow"),
  loading: document.querySelector("#photo-loading"),
  loadingLabel: document.querySelector("#photo-loading-label"),
  credit: document.querySelector("#photo-credit"),
  tip: document.querySelector("#map-tip"),
  mapResult: document.querySelector("#map-result"),
  resultCopy: document.querySelector("#result-copy"),
  resultEyebrow: document.querySelector("#result-eyebrow"),
  resultLocation: document.querySelector("#result-location"),
  resultPoints: document.querySelector("#result-points"),
  confettiCanvas: document.querySelector("#confetti-canvas"),
  guessButton: document.querySelector("#guess-button"),
  guessButtonLabel: document.querySelector("#guess-button-label"),
  guessNote: document.querySelector("#guess-note"),
  roundResult: document.querySelector("#round-result"),
  actualLocation: document.querySelector("#actual-location"),
  actualDistance: document.querySelector("#actual-distance"),
  roundScore: document.querySelector("#round-score"),
  resetPin: document.querySelector("#reset-pin"),
  gameLayout: document.querySelector("#game-layout"),
  locationPanel: document.querySelector("#location-panel"),
  personPanel: document.querySelector("#person-panel"),
  modeButtons: [...document.querySelectorAll(".mode-button")],
  modeLiveLabel: document.querySelector("#mode-live-label"),
  photoFooterNote: document.querySelector("#photo-footer-note"),
  footerTagline: document.querySelector("#footer-tagline"),
  howDescription: document.querySelector("#how-description"),
  personRoundTag: document.querySelector("#person-round-tag"),
  quizPanelEyebrow: document.querySelector("#quiz-panel-eyebrow"),
  quizPanelTitle: document.querySelector("#quiz-panel-title"),
  quizCategory: document.querySelector("#quiz-category"),
  quizPrompt: document.querySelector("#quiz-prompt"),
  personChoices: document.querySelector("#person-choices"),
  personReveal: document.querySelector("#person-reveal"),
  personResultLabel: document.querySelector("#person-result-label"),
  personAnswer: document.querySelector("#person-answer"),
  personResultScore: document.querySelector("#person-result-score"),
  personFact: document.querySelector("#person-fact"),
  personGuessNote: document.querySelector("#person-guess-note"),
  personGuessButton: document.querySelector("#person-guess-button"),
  personGuessButtonLabel: document.querySelector("#person-guess-button-label"),
};

const map = L.map("map", { worldCopyJump: true, minZoom: 2, maxZoom: 9 }).setView([22, 8], 2);
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
  maxZoom: 19,
  attribution: "Tiles &copy; Esri &mdash; Source: Esri, Garmin, USGS, NOAA, and OpenStreetMap contributors",
}).addTo(map);

const guessIcon = L.divIcon({
  className: "guess-marker",
  html: '<span style="display:block;width:17px;height:17px;border:3px solid #fff;border-radius:50%;background:#ff9a6b;box-shadow:0 2px 12px #111"></span>',
  iconSize: [17, 17],
  iconAnchor: [8, 8],
});
const answerIcon = L.divIcon({
  className: "answer-marker",
  html: '<span style="display:block;width:17px;height:17px;border:3px solid #fff;border-radius:50%;background:#c8f169;box-shadow:0 2px 12px #111"></span>',
  iconSize: [17, 17],
  iconAnchor: [8, 8],
});

let round = 0;
let score = 0;
let places = [];
let subjectPool = [];
let playedSubjects = [];
let currentSubject = null;
let selectedSubjectName = null;
let subjectLoadRequest = 0;
let gameMode = "location";
let currentPlace = null;
let guessMarker = null;
let answerMarker = null;
let resultLine = null;
let hasGuessed = false;
let photoRequest = 0;
let audioContext = null;
let photoScale = 1;
let photoOffsetX = 0;
let photoOffsetY = 0;
let photoDrag = null;
let scoreAnimationFrame = 0;

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function updateHeader(animateScore = false) {
  const displayedRound = Math.min(round + 1, TOTAL_ROUNDS);
  elements.roundCounter.innerHTML = `ROUND <strong>${displayedRound}</strong><span> / ${TOTAL_ROUNDS}</span>`;
  [...elements.roundProgress.children].forEach((segment, index) => {
    segment.classList.toggle("is-complete", index < round);
    segment.classList.toggle("is-current", index === round && round < TOTAL_ROUNDS);
  });

  if (scoreAnimationFrame) cancelAnimationFrame(scoreAnimationFrame);
  scoreAnimationFrame = 0;
  const startScore = Number(elements.totalScore.textContent.replace(/,/g, "")) || 0;
  if (!animateScore || startScore === score) {
    elements.totalScore.textContent = score.toLocaleString();
    return;
  }

  const startedAt = performance.now();
  const duration = 650;
  elements.scorePill.classList.remove("is-scoring");
  void elements.scorePill.offsetWidth;
  elements.scorePill.classList.add("is-scoring");
  function animate(now) {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = 1 - (1 - progress) ** 3;
    const currentScore = Math.round(startScore + (score - startScore) * eased);
    elements.totalScore.textContent = currentScore.toLocaleString();
    if (progress < 1) {
      scoreAnimationFrame = requestAnimationFrame(animate);
    } else {
      scoreAnimationFrame = 0;
      elements.scorePill.classList.remove("is-scoring");
    }
  }
  scoreAnimationFrame = requestAnimationFrame(animate);
}

function syncThemeButton(theme) {
  const isLight = theme === "light";
  const nextTheme = isLight ? "dark" : "light";
  const label = nextTheme.toUpperCase();
  elements.themeToggle.setAttribute("aria-pressed", String(isLight));
  elements.themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
  elements.themeToggle.title = `Switch to ${nextTheme} theme`;
  elements.themeToggleIcon.textContent = isLight ? "☾" : "☼";
  elements.themeToggleLabel.textContent = label;
}

function setTheme(theme, persist = true) {
  document.documentElement.dataset.theme = theme;
  syncThemeButton(theme);
  document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#f4f6ef" : "#0c120f";
  if (!persist) return;
  try {
    localStorage.setItem("somewhere-theme", theme);
  } catch (error) {
    console.warn("Could not save the theme preference:", error);
  }
}

function updateModeUI() {
  const isPersonMode = gameMode === "person";
  const isThingMode = gameMode === "thing";
  const isQuizMode = isPersonMode || isThingMode;
  elements.locationPanel.hidden = isQuizMode;
  elements.personPanel.hidden = !isQuizMode;
  elements.modeButtons.forEach((button) => {
    const active = button.dataset.mode === gameMode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  elements.gameLayout.setAttribute("aria-label", isPersonMode
    ? "Who is this? guessing game"
    : isThingMode ? "What is this? guessing game" : "Where is this? location guessing game");
  elements.personPanel.setAttribute("aria-label", isThingMode ? "Guess the pictured object" : "Guess the person's name");
  elements.modeLiveLabel.textContent = isPersonMode ? "WHO IS THIS?" : isThingMode ? "WHAT IS THIS?" : "YOU ARE SOMEWHERE";
  elements.photoFooterNote.textContent = isPersonMode ? "A new face every round" : isThingMode ? "A new mystery object every round" : "A new place every round";
  elements.footerTagline.textContent = isPersonMode
    ? "FIVE FACES. FIVE GUESSES."
    : isThingMode ? "FIVE OBJECTS. FIVE GUESSES." : "FIVE ROUNDS. ONE WORLD.";
  elements.howDescription.textContent = isPersonMode
    ? "Study each portrait and choose the person's name. Get it right to earn points. Five faces make one game."
    : isThingMode
      ? "Study each object and choose what you think it is. Product names are blurred when they appear in the photo. Five objects make one game."
      : "Choose a mode: explore a photo and pin where it was taken, study a portrait and name the person, or identify a mystery object. Each game is five rounds.";
  elements.quizPanelEyebrow.textContent = isThingMode ? "THE OBJECT CHALLENGE" : "THE FACE CHALLENGE";
  elements.quizPanelTitle.textContent = isThingMode ? "What is this?" : "Who is this?";
  elements.quizCategory.textContent = isThingMode ? "MYSTERY OBJECT" : "A FACE FROM HISTORY";
  elements.quizPrompt.textContent = isThingMode
    ? "Study the item, then choose what you think it is."
    : "Study the portrait, then choose the person's name.";
  elements.personGuessButtonLabel.textContent = isThingMode ? "SUBMIT GUESS" : "SUBMIT ANSWER";
  elements.personRoundTag.textContent = `${isThingMode ? "OBJECT" : "PORTRAIT"} ${Math.min(round + 1, TOTAL_ROUNDS)} / ${TOTAL_ROUNDS}`;
}

function clearMapResult() {
  [guessMarker, answerMarker, resultLine].forEach((layer) => {
    if (layer) map.removeLayer(layer);
  });
  guessMarker = null;
  answerMarker = null;
  resultLine = null;
}

function selectGuess(latlng) {
  if (hasGuessed || round >= TOTAL_ROUNDS) return;
  if (guessMarker) map.removeLayer(guessMarker);
  guessMarker = L.marker(latlng, { icon: guessIcon }).addTo(map);
  elements.tip.hidden = true;
  elements.mapResult.hidden = true;
  elements.guessButton.disabled = false;
  elements.guessNote.textContent = `PIN SET · ${latlng.lat.toFixed(2)}°, ${latlng.lng.toFixed(2)}°`;
}

function resetPhotoView() {
  photoScale = 1;
  photoOffsetX = 0;
  photoOffsetY = 0;
  elements.photo.style.setProperty("--photo-scale", photoScale);
  elements.photo.style.setProperty("--photo-x", "0px");
  elements.photo.style.setProperty("--photo-y", "0px");
  elements.photo.classList.remove("is-dragging");
  elements.photo.classList.remove("is-zoomed");
  updatePhotoControls();
  updateLabelBlur();
}

function updatePhotoControls() {
  elements.zoomOut.disabled = photoScale <= 1;
  elements.zoomIn.disabled = photoScale >= 3;
}

function clampPhotoPan() {
  const maxX = elements.photoFrame.clientWidth * (photoScale - 1) / 2;
  const maxY = elements.photoFrame.clientHeight * (photoScale - 1) / 2;
  photoOffsetX = Math.min(maxX, Math.max(-maxX, photoOffsetX));
  photoOffsetY = Math.min(maxY, Math.max(-maxY, photoOffsetY));
}

function applyPhotoView() {
  clampPhotoPan();
  elements.photo.style.setProperty("--photo-scale", photoScale);
  elements.photo.style.setProperty("--photo-x", `${photoOffsetX}px`);
  elements.photo.style.setProperty("--photo-y", `${photoOffsetY}px`);
  elements.photo.classList.toggle("is-zoomed", photoScale > 1);
  updatePhotoControls();
  updateLabelBlur();
}

function updateLabelBlur() {
  const region = gameMode === "thing" ? currentSubject?.labelRegion : null;
  if (!region || elements.photo.hidden || !elements.photo.naturalWidth) {
    elements.labelBlur.hidden = true;
    return;
  }

  const frameWidth = elements.photoFrame.clientWidth;
  const frameHeight = elements.photoFrame.clientHeight;
  const coverScale = Math.max(frameWidth / elements.photo.naturalWidth, frameHeight / elements.photo.naturalHeight);
  const renderedWidth = elements.photo.naturalWidth * coverScale * photoScale;
  const renderedHeight = elements.photo.naturalHeight * coverScale * photoScale;
  const left = frameWidth / 2 + photoOffsetX + (region.x - .5) * renderedWidth;
  const top = frameHeight / 2 + photoOffsetY + (region.y - .5) * renderedHeight;
  elements.labelBlur.style.left = `${left}px`;
  elements.labelBlur.style.top = `${top}px`;
  elements.labelBlur.style.width = `${region.width * renderedWidth}px`;
  elements.labelBlur.style.height = `${region.height * renderedHeight}px`;
  elements.labelBlur.hidden = false;
}

function zoomPhoto(amount) {
  photoScale = Math.min(3, Math.max(1, photoScale + amount));
  applyPhotoView();
}

async function loadPhoto(place, clueText = "Read the clues. Pin your best guess.") {
  const requestId = ++photoRequest;
  elements.loading.hidden = false;
  elements.loadingLabel.textContent = "Finding somewhere…";
  elements.photo.hidden = true;
  elements.photoControls.hidden = true;
  elements.labelBlur.hidden = true;
  elements.fallback.hidden = false;
  elements.credit.hidden = true;
  resetPhotoView();
  elements.eyebrow.textContent = "A PLACE ON EARTH";
  elements.title.innerHTML = "Where in the world<br>are you?";
  elements.subtitle.textContent = "Look around. Find your place on the map.";
  const params = new URLSearchParams({
    action: "query",
    generator: "geosearch",
    ggscoord: `${place.lat}|${place.lon}`,
    ggsradius: "10000",
    ggsnamespace: "6",
    ggslimit: "40",
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "1400",
    format: "json",
    origin: "*",
  });

  try {
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
    if (!response.ok) throw new Error(`Wikimedia Commons returned ${response.status}`);
    const data = await response.json();
    if (requestId !== photoRequest) return;
    const pages = Object.values(data.query?.pages ?? {});
    const candidates = pages
      .filter((page) => page.imageinfo?.[0]?.thumburl)
      .filter((page) => !page.title?.toLowerCase().endsWith(".svg"))
      .map((page) => ({ page, info: page.imageinfo[0] }));
    if (candidates.length === 0) throw new Error("No geotagged photos found nearby");

    const { page, info } = candidates[Math.floor(Math.random() * candidates.length)];
    const imageUrl = info.thumburl;
    const image = new Image();
    image.onload = () => {
      if (requestId !== photoRequest) return;
      elements.photo.src = imageUrl;
      elements.photo.alt = `A Wikimedia Commons photo from near ${place.name}`;
      elements.photo.hidden = false;
      elements.photoControls.hidden = false;
      elements.fallback.hidden = true;
      elements.eyebrow.textContent = "SOMEWHERE IN THE WORLD";
      elements.title.textContent = "Where are you?";
      elements.subtitle.textContent = clueText;
      resetPhotoView();
      const metadata = info.extmetadata ?? {};
      const author = metadata.Artist?.value?.replace(/<[^>]*>/g, "").trim() || "Wikimedia Commons contributor";
      const license = metadata.LicenseShortName?.value?.trim();
      const descriptionUrl = info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`;
      elements.credit.innerHTML = `<a href="${escapeAttribute(descriptionUrl)}" target="_blank" rel="noreferrer">${escapeHtml(author)}${license ? ` · ${escapeHtml(license)}` : ""}</a>`;
      elements.credit.hidden = false;
      elements.loading.hidden = true;
    };
    image.onerror = () => {
      if (requestId !== photoRequest) return;
      elements.loading.hidden = true;
      elements.subtitle.textContent = "Photo unavailable this round. You can still make a guess.";
    };
    image.src = imageUrl;
  } catch (error) {
    if (requestId !== photoRequest) return;
    console.warn("Could not load a location photo:", error);
    elements.loading.hidden = true;
    elements.subtitle.textContent = "Photo unavailable this round. You can still make a guess.";
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

function hasFreeImageLicense(licenseName) {
  return /^(public domain|cc0(?:\s|$)|cc by(?:-sa)?(?:\s|$))/i.test(licenseName.trim());
}

function plainTextFromHtml(value) {
  const documentFragment = new DOMParser().parseFromString(value, "text/html");
  return documentFragment.body.textContent.trim();
}

async function loadSubjectPhoto(subject) {
  const requestId = ++photoRequest;
  const isThingMode = gameMode === "thing";
  const subjectType = isThingMode ? "object photo" : "portrait";
  elements.loading.hidden = false;
  elements.loadingLabel.textContent = isThingMode ? "Finding a free object photo…" : "Finding a free portrait…";
  elements.photo.hidden = true;
  elements.photoControls.hidden = true;
  elements.labelBlur.hidden = true;
  elements.fallback.hidden = false;
  elements.credit.hidden = true;
  resetPhotoView();
  elements.eyebrow.textContent = isThingMode ? "MYSTERY OBJECT" : "A FACE FROM HISTORY";
  elements.title.textContent = isThingMode ? "What is this?" : "Who is this?";
  elements.subtitle.textContent = isThingMode ? "Look closely. Can you identify this item?" : "Look closely. Can you name this person?";

  try {
    const articleUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(subject.wikiTitle.replace(/ /g, "_"))}`;
    const articleResponse = await fetch(articleUrl);
    if (!articleResponse.ok) throw new Error(`Wikipedia returned ${articleResponse.status}`);
    const article = await articleResponse.json();
    const source = article.thumbnail?.source;
    if (!source) throw new Error(`No image is available for this ${subjectType}`);

    const imageUrl = new URL(source);
    if (!/(^|\.)wikimedia\.org$/i.test(imageUrl.hostname)) throw new Error("Image is not hosted by Wikimedia");
    const path = imageUrl.pathname.split("/").filter(Boolean);
    const thumbIndex = path.lastIndexOf("thumb");
    const fileName = decodeURIComponent(thumbIndex >= 0 ? path[thumbIndex + 3] : path[path.length - 1]);
    if (!fileName) throw new Error("Could not identify the Commons image");

    const params = new URLSearchParams({
      action: "query",
      titles: `File:${fileName}`,
      prop: "imageinfo",
      iiprop: "url|extmetadata",
      iiurlwidth: "1400",
      format: "json",
      origin: "*",
    });
    const commonsResponse = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
    if (!commonsResponse.ok) throw new Error(`Wikimedia Commons returned ${commonsResponse.status}`);
    const commons = await commonsResponse.json();
    const page = Object.values(commons.query?.pages ?? {})[0];
    const info = page?.imageinfo?.[0];
    const metadata = info?.extmetadata ?? {};
    const license = metadata.LicenseShortName?.value?.trim() || "";
    if (!info?.thumburl || !hasFreeImageLicense(license)) {
      throw new Error(`Image has no supported free license${license ? ` (${license})` : ""}`);
    }

    const preloadedImage = new Image();
    const imageLoaded = await new Promise((resolve) => {
      preloadedImage.onload = () => resolve(true);
      preloadedImage.onerror = () => resolve(false);
      preloadedImage.src = info.thumburl;
      if (preloadedImage.complete) resolve(preloadedImage.naturalWidth > 0);
    });
      if (!imageLoaded) throw new Error("Image could not be loaded");
    if (requestId !== photoRequest) return false;

    elements.photo.src = info.thumburl;
      elements.photo.alt = isThingMode ? "A mystery product or object to identify" : "Portrait of a historical figure to identify";
    elements.photo.hidden = false;
    elements.photoControls.hidden = false;
    elements.fallback.hidden = true;
      elements.eyebrow.textContent = isThingMode ? "MYSTERY OBJECT" : "A FACE FROM HISTORY";
      elements.title.textContent = isThingMode ? "What is this?" : "Who is this?";
      elements.subtitle.textContent = isThingMode ? "Look closely. Can you identify this item?" : "Look closely. Can you name this person?";
    resetPhotoView();
      updateLabelBlur();

    const artist = metadata.Artist?.value ? plainTextFromHtml(metadata.Artist.value) : "Wikimedia Commons contributor";
    const creditLink = document.createElement("a");
    creditLink.href = info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`;
    creditLink.target = "_blank";
    creditLink.rel = "noreferrer";
    creditLink.textContent = `${artist} · ${license}`;
    elements.credit.replaceChildren(creditLink);
    elements.credit.hidden = false;
    elements.loading.hidden = true;
    return true;
  } catch (error) {
    if (requestId !== photoRequest) return false;
    console.warn(`Could not load a free ${subjectType} for ${subject.name}:`, error);
    elements.loading.hidden = true;
    elements.photo.hidden = true;
    elements.labelBlur.hidden = true;
    elements.fallback.hidden = false;
    elements.subtitle.textContent = `Looking for another freely licensed ${subjectType}…`;
    return false;
  }
}

function renderSubjectChoices() {
  const subjects = gameMode === "thing" ? THINGS : PEOPLE;
  const distractors = shuffle(subjects.filter((subject) => subject.name !== currentSubject.name)).slice(0, 3);
  const choices = shuffle([currentSubject, ...distractors]);
  elements.personChoices.replaceChildren();
  choices.forEach((subject, index) => {
    const button = document.createElement("button");
    button.className = "person-choice";
    button.type = "button";
    button.dataset.subjectName = subject.name;
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = `<span class="person-choice-letter">${String.fromCharCode(65 + index)}</span><span>${escapeHtml(subject.name)}</span><span class="person-choice-check" aria-hidden="true">✓</span>`;
    elements.personChoices.append(button);
  });
}

async function loadSubjectForRound() {
  const requestId = ++subjectLoadRequest;
  const roundAtStart = round;
  const modeAtStart = gameMode;
  const alreadyUsed = new Set(playedSubjects.map((subject) => subject.name));
  const candidates = subjectPool.filter((subject) => !alreadyUsed.has(subject.name));
  for (const subject of candidates) {
    currentSubject = subject;
    const loaded = await loadSubjectPhoto(subject);
    if (requestId !== subjectLoadRequest || gameMode !== modeAtStart || round !== roundAtStart) return;
    if (!loaded) continue;
    playedSubjects.push(subject);
    renderSubjectChoices();
    elements.personRoundTag.textContent = `${gameMode === "thing" ? "OBJECT" : "PORTRAIT"} ${round + 1} / ${TOTAL_ROUNDS}`;
    return;
  }

  elements.loading.hidden = true;
  currentSubject = null;
  elements.title.textContent = gameMode === "thing" ? "Objects unavailable" : "Portraits unavailable";
  elements.subtitle.textContent = "We couldn't find a free image right now. Try again later.";
  elements.personGuessNote.textContent = "Images couldn't be loaded. Switch modes or reload to try again.";
}

function startRound() {
  if (round >= TOTAL_ROUNDS) {
    finishGame();
    return;
  }
  const isQuizMode = gameMode === "person" || gameMode === "thing";
  if (isQuizMode) {
    currentSubject = null;
  } else {
    currentPlace = places[round];
    map.setView([22, 8], 2);
  }
  selectedSubjectName = null;
  hasGuessed = false;
  clearMapResult();
  elements.roundResult.hidden = true;
  elements.tip.hidden = false;
  elements.mapResult.hidden = true;
  elements.resetPin.hidden = isQuizMode;
  elements.resetPin.disabled = isQuizMode;
  elements.guessButton.disabled = true;
  elements.guessButtonLabel.textContent = "MAKE A GUESS";
  elements.guessNote.textContent = "Your pin is your final answer.";
  elements.personChoices.replaceChildren();
  elements.labelBlur.hidden = true;
  elements.personReveal.hidden = true;
  elements.personGuessNote.textContent = gameMode === "thing" ? "Choose an object to lock in your guess." : "Choose a name to lock in your answer.";
  elements.personGuessButton.disabled = true;
  elements.personGuessButtonLabel.textContent = gameMode === "thing" ? "SUBMIT GUESS" : "SUBMIT ANSWER";
  elements.resultEyebrow.textContent = "THE LOCATION";
  elements.actualDistance.textContent = "";
  updateHeader();

  if (isQuizMode) {
    elements.personRoundTag.textContent = `${gameMode === "thing" ? "OBJECT" : "PORTRAIT"} ${round + 1} / ${TOTAL_ROUNDS}`;
    elements.photo.hidden = true;
    elements.photoControls.hidden = true;
    elements.fallback.hidden = false;
    elements.credit.hidden = true;
    loadSubjectForRound();
    return;
  }

  elements.photo.hidden = true;
  elements.photoControls.hidden = true;
  elements.fallback.hidden = true;
  elements.credit.hidden = true;
  loadPhoto(currentPlace);
}

function distanceKm(from, to) {
  const radians = (degrees) => degrees * Math.PI / 180;
  const dLat = radians(to.lat - from.lat);
  const dLon = radians(to.lng - from.lng);
  const lat1 = radians(from.lat);
  const lat2 = radians(to.lat);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function submitGuess() {
  if (!guessMarker || hasGuessed || !currentPlace) return;
  hasGuessed = true;
  playGuessSound();
  const guess = guessMarker.getLatLng();
  const actual = L.latLng(currentPlace.lat, currentPlace.lon);
  const distance = distanceKm(guess, actual);
  const earned = Math.round(MAX_ROUND_SCORE * Math.exp(-distance / 2000));
  score += earned;

  answerMarker = L.marker(actual, { icon: answerIcon }).addTo(map);
  resultLine = L.polyline([guess, actual], {
    color: "#c8f169",
    weight: 4,
    dashArray: "7 8",
    opacity: .95,
    className: "guess-line",
  }).addTo(map);
  animateGuessLine();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  map.fitBounds(L.latLngBounds([guess, actual]).pad(.18), { maxZoom: 5, animate: !reduceMotion });

  elements.tip.hidden = true;
  elements.mapResult.hidden = false;
  elements.resultCopy.textContent = `${Math.round(distance).toLocaleString()} km`;
  elements.resultEyebrow.textContent = resultMessage(distance);
  elements.resultLocation.textContent = currentPlace.name;
  elements.resultPoints.textContent = `+${earned.toLocaleString()}`;
  elements.actualLocation.textContent = currentPlace.name;
  elements.actualDistance.textContent = `${Math.round(distance).toLocaleString()} km away`;
  elements.roundScore.textContent = `+${earned.toLocaleString()}`;
  elements.roundResult.hidden = false;
  elements.guessButtonLabel.textContent = round === TOTAL_ROUNDS - 1 ? "SEE FINAL SCORE" : "NEXT LOCATION";
  elements.guessButton.disabled = false;
  elements.resetPin.hidden = true;
  elements.resetPin.disabled = true;
  elements.guessNote.textContent = "RESULT SHOWN ABOVE · LINE CONNECTS YOUR GUESS";
  updateHeader(true);
  burstConfetti();
}

function submitSubjectGuess() {
  if (!currentSubject || !selectedSubjectName || hasGuessed) return;
  hasGuessed = true;
  playGuessSound();
  const isThingMode = gameMode === "thing";
  const isCorrect = selectedSubjectName === currentSubject.name;
  const earned = isCorrect ? MAX_ROUND_SCORE : 0;
  score += earned;

  [...elements.personChoices.children].forEach((button) => {
    const isAnswer = button.dataset.subjectName === currentSubject.name;
    const isSelected = button.dataset.subjectName === selectedSubjectName;
    button.disabled = true;
    button.classList.toggle("is-correct", isAnswer);
    button.classList.toggle("is-wrong", isSelected && !isCorrect);
  });

  elements.personResultLabel.textContent = isCorrect ? "THAT'S RIGHT" : "THE ANSWER";
  elements.personAnswer.textContent = currentSubject.name;
  elements.personResultScore.textContent = `+${earned.toLocaleString()}`;
  elements.personFact.textContent = currentSubject.fact;
  elements.personReveal.hidden = false;
  elements.personGuessNote.textContent = isCorrect
    ? "CORRECT ANSWER · BEAUTIFULLY DONE"
    : isThingMode ? "NOT QUITE · THE OBJECT IS REVEALED ABOVE" : "NOT QUITE · THE PORTRAIT IS REVEALED ABOVE";
  elements.personGuessButtonLabel.textContent = round === TOTAL_ROUNDS - 1
    ? "SEE FINAL SCORE"
    : isThingMode ? "NEXT OBJECT" : "NEXT PERSON";
  elements.personGuessButton.disabled = false;
  updateHeader(true);
  if (isCorrect) burstConfetti();
}

function resultMessage(distance) {
  if (distance < 25) return "BULLSEYE";
  if (distance < 250) return "INCREDIBLE GUESS";
  if (distance < 1000) return "NICE INSTINCTS";
  if (distance < 5000) return "GOOD EFFORT";
  return "A WORLD AWAY";
}

function playGuessSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  try {
    audioContext = audioContext || new AudioContextClass();
    if (audioContext.state === "suspended") audioContext.resume();
    const now = audioContext.currentTime;
    [659.25, 830.61, 987.77].forEach((frequency, index) => {
      const start = now + index * .085;
      const oscillator = audioContext.createOscillator();
      const volume = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      volume.gain.setValueAtTime(.0001, start);
      volume.gain.exponentialRampToValueAtTime(.075, start + .018);
      volume.gain.exponentialRampToValueAtTime(.0001, start + .19);
      oscillator.connect(volume);
      volume.connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + .2);
    });
  } catch (error) {
    console.warn("Could not play the guess sound:", error);
  }
}

function animateGuessLine() {
  const path = resultLine?.getElement();
  if (!path) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof path.animate !== "function") {
    path.style.strokeDasharray = "9 7";
    path.style.strokeDashoffset = "0";
    return;
  }
  const length = path.getTotalLength();
  path.style.strokeDasharray = `${length}`;
  path.style.strokeDashoffset = `${length}`;
  path.animate(
    [{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
    { duration: 900, easing: "ease-out", fill: "forwards" },
  ).onfinish = () => {
    path.style.strokeDasharray = "9 7";
    path.style.strokeDashoffset = "0";
  };
}

function burstConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = elements.confettiCanvas;
  const bounds = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = bounds.width * ratio;
  canvas.height = bounds.height * ratio;
  const context = canvas.getContext("2d");
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const colors = ["#c8f169", "#ff9a6b", "#f0f3ed", "#f5cf68", "#80d9cb"];
  const particles = Array.from({ length: 75 }, () => ({
    x: bounds.width * (.3 + Math.random() * .4),
    y: bounds.height * .4,
    vx: (Math.random() - .5) * 9,
    vy: -3 - Math.random() * 7,
    gravity: .14 + Math.random() * .12,
    spin: (Math.random() - .5) * .24,
    angle: Math.random() * Math.PI,
    size: 3 + Math.random() * 4,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
  const startedAt = performance.now();

  function draw(now) {
    const elapsed = now - startedAt;
    context.clearRect(0, 0, bounds.width, bounds.height);
    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += particle.gravity;
      particle.angle += particle.spin;
      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.angle);
      context.globalAlpha = Math.max(0, 1 - elapsed / 1500);
      context.fillStyle = particle.color;
      context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 1.7);
      context.restore();
    });
    if (elapsed < 1500) {
      window.requestAnimationFrame(draw);
    } else {
      context.clearRect(0, 0, bounds.width, bounds.height);
    }
  }

  window.requestAnimationFrame(draw);
}

function finishGame() {
  photoRequest++;
  subjectLoadRequest++;
  const isPersonMode = gameMode === "person";
  const isThingMode = gameMode === "thing";
  const isQuizMode = isPersonMode || isThingMode;
  elements.loading.hidden = true;
  elements.photo.hidden = true;
  elements.photoControls.hidden = true;
  elements.labelBlur.hidden = true;
  elements.fallback.hidden = false;
  elements.credit.hidden = true;
  elements.eyebrow.textContent = isPersonMode ? "FACE CHALLENGE COMPLETE" : isThingMode ? "OBJECT CHALLENGE COMPLETE" : "JOURNEY COMPLETE";
  elements.title.textContent = `${score.toLocaleString()} points`;
  elements.subtitle.textContent = isPersonMode
    ? "Five faces down. Ready for another round?"
    : isThingMode ? "Five objects identified. Ready for another round?" : "The world is waiting. Take another trip?";
  elements.roundCounter.innerHTML = "ALL <strong>5</strong><span> ROUNDS</span>";
  [...elements.roundProgress.children].forEach((segment) => {
    segment.classList.remove("is-current");
    segment.classList.add("is-complete");
  });
  elements.guessButtonLabel.textContent = "PLAY AGAIN";
  elements.guessButton.disabled = false;
  elements.guessNote.textContent = "Your next adventure is one click away.";
  elements.personGuessButtonLabel.textContent = "PLAY AGAIN";
  elements.personGuessButton.disabled = false;
  elements.personChoices.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  if (isQuizMode) {
    elements.personResultLabel.textContent = "CHALLENGE COMPLETE";
    elements.personAnswer.textContent = `${score.toLocaleString()} points`;
    elements.personResultScore.textContent = `${TOTAL_ROUNDS} / ${TOTAL_ROUNDS}`;
    elements.personFact.textContent = isThingMode
      ? "You made it through all five mystery objects. Ready for a new set?"
      : "You made it through all five portraits. Ready to meet a new group?";
    elements.personReveal.hidden = false;
    elements.personGuessNote.textContent = isThingMode
      ? "Your next object challenge is one click away."
      : "Your next face challenge is one click away.";
  }
  elements.tip.hidden = true;
  elements.mapResult.hidden = true;
  elements.roundResult.hidden = true;
  clearMapResult();
  elements.resetPin.hidden = true;
  elements.resetPin.disabled = true;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    map.setView([22, 8], 2);
  } else {
    map.flyTo([22, 8], 2, { duration: .8 });
  }
}

function newGame(mode = gameMode) {
  gameMode = mode;
  updateModeUI();
  round = 0;
  score = 0;
  places = gameMode === "location" ? shuffle(PLACES).slice(0, TOTAL_ROUNDS) : [];
  subjectPool = gameMode === "person" ? shuffle(PEOPLE) : gameMode === "thing" ? shuffle(THINGS) : [];
  playedSubjects = [];
  currentPlace = null;
  currentSubject = null;
  selectedSubjectName = null;
  requestAnimationFrame(() => {
    map.invalidateSize();
    if (gameMode === "location") map.setView([22, 8], 2);
  });
  updateHeader();
  startRound();
}

map.on("click", (event) => selectGuess(event.latlng));
elements.modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.mode !== gameMode) newGame(button.dataset.mode);
  });
});
elements.personChoices.addEventListener("click", (event) => {
  const choice = event.target.closest("button.person-choice");
  if (!choice || hasGuessed || !currentSubject) return;
  selectedSubjectName = choice.dataset.subjectName;
  [...elements.personChoices.children].forEach((button) => {
    const selected = button === choice;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  elements.personGuessNote.textContent = `${gameMode === "thing" ? "GUESS" : "ANSWER"} SELECTED · ${selectedSubjectName.toUpperCase()}`;
  elements.personGuessButton.disabled = false;
});
elements.zoomIn.addEventListener("click", () => zoomPhoto(.25));
elements.zoomOut.addEventListener("click", () => zoomPhoto(-.25));
elements.resetPhoto.addEventListener("click", resetPhotoView);
elements.photo.addEventListener("wheel", (event) => {
  if (elements.photo.hidden) return;
  event.preventDefault();
  zoomPhoto(event.deltaY < 0 ? .2 : -.2);
}, { passive: false });
elements.photo.addEventListener("pointerdown", (event) => {
  if (photoScale <= 1 || event.button !== 0) return;
  photoDrag = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    offsetX: photoOffsetX,
    offsetY: photoOffsetY,
  };
  elements.photo.setPointerCapture(event.pointerId);
  elements.photo.classList.add("is-dragging");
});
elements.photo.addEventListener("pointermove", (event) => {
  if (!photoDrag || photoDrag.pointerId !== event.pointerId) return;
  photoOffsetX = photoDrag.offsetX + event.clientX - photoDrag.startX;
  photoOffsetY = photoDrag.offsetY + event.clientY - photoDrag.startY;
  applyPhotoView();
});
function endPhotoDrag(event) {
  if (!photoDrag || photoDrag.pointerId !== event.pointerId) return;
  photoDrag = null;
  elements.photo.classList.remove("is-dragging");
}

function scrollToPhotoOnMobile() {
  if (!window.matchMedia("(max-width: 900px)").matches) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  elements.photoFrame.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

elements.photo.addEventListener("pointerup", endPhotoDrag);
elements.photo.addEventListener("pointercancel", endPhotoDrag);
window.addEventListener("resize", updateLabelBlur);
elements.resetPin.addEventListener("click", () => {
  if (hasGuessed) return;
  if (guessMarker) map.removeLayer(guessMarker);
  guessMarker = null;
  elements.tip.hidden = false;
  elements.mapResult.hidden = true;
  elements.guessButton.disabled = true;
  elements.guessNote.textContent = "Your pin is your final answer.";
});
elements.guessButton.addEventListener("click", () => {
  if (round >= TOTAL_ROUNDS) {
    newGame();
    scrollToPhotoOnMobile();
  } else if (hasGuessed) {
    round++;
    startRound();
    scrollToPhotoOnMobile();
  } else {
    submitGuess();
  }
});
elements.personGuessButton.addEventListener("click", () => {
  if (round >= TOTAL_ROUNDS) {
    newGame(gameMode);
    scrollToPhotoOnMobile();
  } else if (hasGuessed) {
    round++;
    startRound();
    scrollToPhotoOnMobile();
  } else {
    submitSubjectGuess();
  }
});

const howDialog = document.querySelector("#how-dialog");
setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark", false);
elements.themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  setTheme(nextTheme);
});
document.querySelector("#how-button").addEventListener("click", () => howDialog.showModal());
document.querySelector("#close-dialog").addEventListener("click", () => howDialog.close());
howDialog.addEventListener("click", (event) => {
  if (event.target === howDialog) howDialog.close();
});

newGame();
