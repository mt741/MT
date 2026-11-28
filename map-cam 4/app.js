const lakes = [
  { id: "alakol", x: 4363, y: 1968, duration: 400 },
  { id: "aral", x: 4003, y: 1985, duration: 400 },
  { id: "balkhash", x: 4253, y: 1940, duration: 300 },
  { id: "burabay", x: 4149, y: 1748, duration: 300 },
  { id: "caspian", x: 3834, y: 2108, duration: 200 },
  { id: "taldykol", x: 4185, y: 1799, duration: 300 },
  { id: "tengiz", x: 4143, y: 1814, duration: 300 },
];

const viewport = document.getElementById("viewport");
const world = document.getElementById("world");
const panel = document.getElementById("panel");
const panelInner = document.getElementById("panel-inner");
const toggle = document.getElementById("panel-toggle");
const card = document.getElementById("lake-card");
const zoomIn = document.getElementById("zoom-in");
const zoomOut = document.getElementById("zoom-out");
const infoDialog = document.getElementById("information");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const compact = matchMedia("(max-width: 700px)");
const maxScale = 5;
const languageMenu = document.querySelector(".language");
const languageSummary = languageMenu.querySelector("summary");
const languageButtons = languageMenu.querySelectorAll("[data-language]");
const localeStorageKey = "map-cam-language";
let language = "en";
let copy = locales.en;
const lakeChapterKeys = ["story", "change", "response", "next"];
let selected = null;
let selectedChapter = "story";
let returnFocus = null;
let camera = { x: -3645, y: -1561, z: 1 };
let drag = null;
let closeAnimation;
let scrollAnimation;

panelInner.innerHTML = `
  <label class="search-box">
    <input type="search" autocomplete="off">
    <span class="search-icon" aria-hidden="true"></span>
  </label>
  <ul class="lake-list"></ul>
  <p class="no-results" role="status" hidden></p>
`;
const search = panelInner.querySelector("input");
const list = panelInner.querySelector(".lake-list");
const noResults = panelInner.querySelector(".no-results");

for (const lake of lakes) {
  const marker = document.createElement("button");
  marker.type = "button";
  marker.className = "marker";
  marker.style.left = `${lake.x + 6.5}px`;
  marker.style.top = `${lake.y + 6.5}px`;
  marker.innerHTML = `<img src="assets/pin-${lake.id}.svg" alt="" draggable="false">`;
  marker.addEventListener("click", () => selectLake(lake, marker));
  world.append(marker);
  lake.marker = marker;

  const item = document.createElement("li");
  item.innerHTML = `<button type="button" class="lake-row">
    <img src="assets/pin-list.svg" alt="">
    <span><strong></strong><small></small></span>
  </button>`;
  const row = item.querySelector("button");
  row.addEventListener("click", () => selectLake(lake, row));
  list.append(item);
  lake.item = item;
  lake.nameLabel = row.querySelector("strong");
  lake.regionLabel = row.querySelector("small");
  lake.searchTerms = Object.values(locales).map((locale) =>
    normalizeSearch([...locale.lakes[lake.id], locale.country].join(" ")),
  );
}

function normalizeSearch(value) {
  return value.trim().toLowerCase().normalize("NFC").replaceAll("ё", "е");
}

function preferredLanguage() {
  try {
    const value = localStorage.getItem(localeStorageKey);
    if (Object.hasOwn(locales, value)) return value;
  } catch {
    // Local file and privacy settings can make browser storage unavailable.
  }
  return "en";
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  copy = locales[language];
  document.documentElement.lang = language;
  document.title = copy.title;
  for (const node of document.querySelectorAll("[data-text]")) {
    node.textContent = copy[node.dataset.text];
  }
  for (const node of document.querySelectorAll("[data-label]")) {
    node.setAttribute("aria-label", copy[node.dataset.label]);
  }
  const [first, middle, last] = copy.hero;
  const firstAccent = document.createElement("em");
  firstAccent.textContent = first;
  const lastAccent = document.createElement("em");
  lastAccent.textContent = last;
  document
    .getElementById("hero-title")
    .replaceChildren(firstAccent, middle, lastAccent);
  languageSummary.querySelector("span").textContent = copy.code;
  languageSummary.setAttribute("aria-label", `${copy.language}: ${copy.code}`);
  for (const button of languageButtons) {
    if (button.dataset.language === language) {
      button.setAttribute("aria-current", "true");
    } else {
      button.removeAttribute("aria-current");
    }
  }

  search.placeholder = copy.placeholder;
  search.setAttribute("aria-label", copy.search);
  noResults.textContent = copy.noResults;
  toggle.setAttribute(
    "aria-label",
    panel.classList.contains("collapsed") ? copy.expand : copy.collapse,
  );
  for (const lake of lakes) {
    const [name, region] = copy.lakes[lake.id];
    lake.marker.setAttribute("aria-label", name);
    lake.nameLabel.textContent = name;
    lake.regionLabel.textContent = `${region}, ${copy.country}`;
  }
  if (selected) {
    search.value = copy.lakes[selected.id][0];
    renderLake(selected, false);
  }
  filterLakes();
}

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.language);
    try {
      localStorage.setItem(localeStorageKey, language);
    } catch {
      // The current selection still works without browser storage.
    }
    languageMenu.open = false;
    languageSummary.focus();
  });
}
document.addEventListener("click", (event) => {
  if (languageMenu.open && !languageMenu.contains(event.target))
    languageMenu.open = false;
});

function applyCamera(duration) {
  world.style.transitionDuration = reducedMotion.matches
    ? "0ms"
    : `${duration}ms`;
  world.style.transform = `translate(${camera.x}px, ${camera.y}px) scale(${camera.z})`;
  zoomIn.disabled = camera.z >= maxScale;
  zoomOut.disabled = camera.z <= baseCamera().z;
}

function baseCamera() {
  const scale = Math.min(
    1,
    viewport.clientWidth / 950,
    viewport.clientHeight / 625,
  );
  const x = -3645 * scale + (viewport.clientWidth - 1440 * scale) * 0.35;
  const y = -1561 * scale + (viewport.clientHeight - 750 * scale) * 0.45;
  return { x, y, z: scale };
}

function centerSelected(duration) {
  const openPanel = !panel.classList.contains("collapsed") && !compact.matches;
  const availableWidth =
    viewport.clientWidth - (openPanel ? panel.offsetWidth : 0);
  const z = Math.max(1.15, baseCamera().z * 2.72);
  const pointX = availableWidth * 0.54;
  const photoStory = copy.lakeDetails[selected.id]?.layout === "photo-story";
  const pointY =
    viewport.clientHeight *
    (selected.id === "caspian" || photoStory ? 0.77 : 0.61);
  viewport.classList.toggle("photo-story-map", photoStory);
  camera = {
    x: pointX - (selected.x + 6.5) * z,
    y: pointY - (selected.y + 6.5) * z,
    z,
  };
  card.style.setProperty("--point-x", `${pointX}px`);
  card.style.setProperty("--point-y", `${pointY}px`);
  card.style.setProperty("--card-duration", `${duration}ms`);
  applyCamera(duration);
}

function filterLakes() {
  const query = normalizeSearch(search.value);
  let count = 0;
  for (const lake of lakes) {
    const matches = lake.searchTerms.some((terms) => terms.includes(query));
    lake.item.hidden = !matches;
    if (matches) count += 1;
  }
  noResults.hidden = count > 0;
}

function selectLake(lake, trigger) {
  if (closeAnimation) closeAnimation.cancel();
  if (selected) clearSelection();
  selected = lake;
  selectedChapter = "story";
  returnFocus = trigger;
  lake.item.classList.add("selected");
  lake.marker.classList.add("selected");
  lake.item.firstElementChild.setAttribute("aria-pressed", "true");
  lake.marker.setAttribute("aria-pressed", "true");
  search.value = copy.lakes[lake.id][0];
  filterLakes();
  if (compact.matches) setPanel(false);
  viewport.classList.add("focused-map");
  const approachDuration = reducedMotion.matches ? 0 : 600;
  card.style.setProperty("--card-delay", `${approachDuration}ms`);
  centerSelected(approachDuration);
  renderLake(lake);
  card.querySelector(".close-lake").focus({ preventScroll: true });
}

function clearSelection() {
  if (!selected) return;
  selected.item.classList.remove("selected");
  selected.marker.classList.remove("selected");
  selected.marker.firstElementChild.src = `assets/pin-${selected.id}.svg`;
  selected.item.firstElementChild.removeAttribute("aria-pressed");
  selected.marker.removeAttribute("aria-pressed");
  selected = null;
}

function closeLake({ restoreFocus = true, resetSearch = true } = {}) {
  if (!selected) return;

  const cameraBeforeClose = camera;
  clearSelection();
  if (resetSearch) search.value = "";
  filterLakes();

  function resetCamera(duration) {
    camera = baseCamera();
    applyCamera(duration);
  }

  if (restoreFocus) {
    const trigger =
      returnFocus?.getClientRects().length && !returnFocus.closest("[inert]")
        ? returnFocus
        : toggle;
    trigger.focus({ preventScroll: true });
  }

  if (reducedMotion.matches || !restoreFocus) {
    card.hidden = true;
    resetCamera(reducedMotion.matches ? 0 : 520);
    return;
  }

  closeAnimation = card.animate(
    [
      { opacity: 1, transform: "translate(-50%, -100%) scale(1)" },
      { opacity: 0, transform: "translate(-50%, -100%) scale(.94)" },
    ],
    { duration: 220, easing: "ease-in", fill: "forwards" },
  );

  closeAnimation.onfinish = () => {
    card.hidden = true;
    closeAnimation.cancel();

    if (camera === cameraBeforeClose && !selected) {
      resetCamera(520);
    }
  };
}

function renderLake(lake, animate = true) {
  const caspian = lake.id === "caspian";
  const [name, region] = copy.lakes[lake.id];
  const chapter = copy.caspian;
  const details = copy.lakeDetails[lake.id];
  const tagline = details?.tagline || (caspian ? chapter.tagline : "");
  card.classList.add("chapter-card");
  card.classList.toggle(
    "photo-story-card",
    caspian || details?.layout === "photo-story",
  );
  card.innerHTML = `
    <div class="lake-card-head">
      <div><h2 id="lake-title"></h2><p>${region}</p></div>
      <button type="button" class="close-lake" aria-label="${copy.closeLake}">
        <img src="assets/lake-close.svg" alt="">
      </button>
    </div>
    ${tagline ? '<p class="chapter-tagline"></p>' : ""}
    <nav class="chapters" aria-label="${caspian ? chapter.chaptersLabel : copy.lakeChaptersLabel}"></nav>
    <div class="chapter-content" id="lake-chapter" tabindex="0"></div>
  `;
  card.querySelector("#lake-title").textContent =
    details?.title || (caspian ? chapter.title : name);
  if (tagline) card.querySelector(".chapter-tagline").textContent = tagline;
  card
    .querySelector(".close-lake")
    .addEventListener("click", () => closeLake());
  const nav = card.querySelector(".chapters");
  const panel = card.querySelector(".chapter-content");
  const buttons = lakeChapterKeys.map((key, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = chapter.chapters[index];
    button.setAttribute("aria-controls", "lake-chapter");
    button.addEventListener("click", () => showChapter(key));
    nav.append(button);
    return button;
  });

  function showChapter(key) {
    selectedChapter = key;
    panel.replaceChildren();
    panel.scrollTop = 0;
    const label = chapter.chapters[lakeChapterKeys.indexOf(key)];
    panel.setAttribute(
      "aria-label",
      caspian && key === "story" ? chapter.storyLabel : `${name} — ${label}`,
    );
    buttons.forEach((button, index) => {
      button.setAttribute(
        "aria-pressed",
        String(lakeChapterKeys[index] === key),
      );
    });

    const content = document.createElement("div");
    content.className = "lake-details";
    appendLakeDetails(content, details?.sections?.[key]);
    if (key === "story") appendLakeDetails(content, details);
    if (content.childElementCount) panel.append(content);
    if (!panel.childElementCount) {
      const note = document.createElement("p");
      note.className = "empty-chapter";
      note.textContent = copy.emptyChapter;
      panel.append(note);
    }
  }

  showChapter(selectedChapter);
  card.hidden = false;
  card.classList.remove("entering");
  if (animate) {
    void card.offsetWidth;
    card.classList.add("entering");
  }
}

function appendCaspianStory(panel, chapter, name) {
  const number = new Intl.NumberFormat(language);
  const [factStart, factAccent, factEnd] = chapter.fact;
  panel.insertAdjacentHTML(
    "beforeend",
    `
    <strong class="chapter-number">№1</strong>
    <p class="chapter-fact">${factStart}<span>${factAccent}</span>${factEnd}</p>
    <p class="chapter-caption">${chapter.caption}</p>
    <div class="size-comparison">
      <figure><img src="assets/caspian-silhouette.svg" alt=""><figcaption>${name}<br>≈${number.format(371000)} ${chapter.unit}</figcaption></figure>
      <figure><img src="assets/germany-silhouette.svg" alt=""><figcaption>${chapter.germany}<br>≈${number.format(357700)} ${chapter.unit}</figcaption></figure>
    </div>
    <div class="story-copy"></div>
    <figure class="seal"><img src="assets/caspian-seal.png" alt="${chapter.seal}"><figcaption>${chapter.seal}</figcaption></figure>
  `,
  );
  const storyCopy = panel.querySelector(".story-copy");
  for (const paragraph of chapter.story.split("\n\n")) {
    const lines = paragraph.split("\n");
    if (lines.length > 1) {
      const heading = document.createElement("h3");
      heading.textContent = lines.shift();
      storyCopy.append(heading);
    }
    const body = document.createElement("p");
    body.textContent = lines.join(" ");
    storyCopy.append(body);
  }
}

function appendLakeDetails(container, details) {
  if (!details) return;

  if (details.hero?.file) {
    const hero = document.createElement("img");
    hero.className = "chapter-hero";
    hero.src = `assets/${encodeURIComponent(details.hero.file)}`;
    hero.alt = details.hero.alt || "";
    container.append(hero);
  }

  if (details.surfaceComparison) {
    appendSurfaceComparison(container, details.surfaceComparison);
  }

  if (details.type) {
    const type = document.createElement("p");
    type.className = "chapter-lake-type";
    type.textContent = details.type;
    container.append(type);
  }
  for (const block of details.blocks || []) {
    const section = document.createElement("section");
    section.className = "chapter-block";
    if (block.heading) {
      const heading = document.createElement("h3");
      heading.textContent = block.heading;
      section.append(heading);
    }
    if (block.lead || block.text || block.runs?.length) {
      const paragraph = document.createElement("p");

      if (block.bold) paragraph.classList.add("chapter-bold");

      if (block.lead) {
        const lead = document.createElement("strong");
        lead.className = "chapter-bold";
        lead.textContent = block.lead;
        paragraph.append(lead, " ");
      }

      if (block.runs?.length) {
        for (const part of block.runs) {
          const url = part.url?.trim() || "";

          if (/^(https?:\/\/|mailto:)/i.test(url)) {
            const link = document.createElement("a");
            link.className = "chapter-inline-link";
            link.href = url;
            link.textContent = part.text;
            paragraph.append(link);
          } else if (part.bold || part.italic || part.underline) {
            const fragment = document.createElement(
              part.bold ? "strong" : part.italic ? "em" : "span",
            );

            if (part.bold) fragment.classList.add("chapter-bold");
            if (part.underline) fragment.classList.add("chapter-underlined");

            fragment.textContent = part.text;
            paragraph.append(fragment);
          } else {
            paragraph.append(part.text);
          }
        }
      } else {
        paragraph.append(block.text || "");
      }

      section.append(paragraph);
    }
    if (block.photo) {
      appendLakeDetails(section, { photos: [block.photo] });
    }
    if (block.links?.length) {
      appendLakeDetails(section, { links: block.links });
    }
    if (block.stats) {
      if (block.stats.variant === "rank") {
        section.classList.add("chapter-block--rank");
      }

      const title = document.createElement("h3");
      title.className = "chapter-stats-title";
      title.textContent = block.stats.title;

      const row = document.createElement("dl");
      row.className = "chapter-stats";

      for (const { year, label: itemLabel, value } of block.stats.items) {
        const column = document.createElement("div");
        const label = document.createElement("dt");
        const number = document.createElement("dd");

        label.textContent = itemLabel ?? year;
        number.textContent = value;
        column.append(label, number);
        row.append(column);
      }

      section.append(title, row);
    }
    if (block.areaLoss) appendAreaLoss(section, block.areaLoss);
    if (block.shoreline) appendShoreline(section, block.shoreline);
    if (block.lakeShape) appendLakeShape(section, block.lakeShape);
    if (block.waterUse) appendWaterUse(section, block.waterUse);
    container.append(section);
  }

  for (const paragraph of (details.text || "").trim().split(/\n\s*\n/)) {
    if (!paragraph) continue;
    const body = document.createElement("p");
    body.textContent = paragraph;
    container.append(body);
  }

  for (const { file, caption = "", alt } of details.photos || []) {
    if (!file?.trim()) continue;

    const figure = document.createElement("figure");
    const image = document.createElement("img");
    const splitCaption = Array.isArray(caption);

    image.src = `assets/${encodeURIComponent(file.trim())}`;
    image.alt = alt ?? (splitCaption ? caption.join(" / ") : caption);
    figure.append(image);

    if (splitCaption ? caption.length > 0 : caption) {
      const label = document.createElement("figcaption");

      if (splitCaption) {
        label.className = "chapter-caption-split";

        for (const text of caption) {
          const part = document.createElement("span");
          part.textContent = text;
          label.append(part);
        }
      } else {
        label.textContent = caption;
      }

      figure.append(label);
    }

    container.append(figure);
  }

  const links = document.createElement("ul");
  links.className = "chapter-links";
  for (const { label, url, icon, prefix, suffix } of details.links || []) {
    const address = url?.trim() || "";
    if (!label?.trim() || !/^(https?:\/\/|mailto:)/i.test(address)) continue;

    const item = document.createElement("li");
    const link = document.createElement("a");
    const symbol = icon === "email" ? "✉ " : icon === "web" ? "🌐 " : "";

    link.href = address;
    const iconFiles = {
      web: "icon-web.png",
      email: "icon-email.png",
    };

    if (iconFiles[icon]) {
      const image = document.createElement("img");
      image.className = "chapter-link-icon";
      image.src = `assets/${iconFiles[icon]}`;
      image.alt = "";
      item.append(image);
    }

    link.append(label);
    if (prefix) item.append(`${prefix} `);
    item.append(link);
    if (suffix) item.append(` ${suffix}`);
    links.append(item);
  }
  if (links.childElementCount) container.append(links);
}
function appendSurfaceComparison(parent, data) {
  const graphic = graphicText(parent, "div", "surface-comparison", "");
  graphicText(graphic, "strong", "surface-rank", data.rank);

  const [start, highlight, end] = data.fact;
  const fact = graphicText(graphic, "p", "surface-fact", start);
  graphicText(fact, "span", "surface-highlight", highlight);
  fact.append(end);

  graphicText(graphic, "p", "surface-note", data.caption);

  const row = graphicText(graphic, "div", "surface-shapes", "");

  for (const { file, label, area } of data.items) {
    const figure = graphicText(row, "figure", "", "");
    const image = document.createElement("img");
    image.src = `assets/${encodeURIComponent(file)}`;
    image.alt = "";
    figure.append(image);

    const caption = graphicText(figure, "figcaption", "", "");
    graphicText(caption, "span", "surface-name", label);
    graphicText(caption, "span", "surface-area", area);
  }
}

function appendLakeShape(parent, data) {
  const graphic = graphicText(parent, "figure", "balkhash-shape", "");
  const columns = graphicText(graphic, "figcaption", "balkhash-sides", "");

  for (const { title, subtitle } of data.sides) {
    const column = graphicText(columns, "div", "", "");
    graphicText(column, "strong", "balkhash-side-title", title);
    graphicText(column, "span", "balkhash-side-subtitle", subtitle);
  }

  const image = document.createElement("img");
  image.src = `assets/${encodeURIComponent(data.file)}`;
  image.alt = data.alt;
  graphic.append(image);
}

function appendWaterUse(parent, data) {
  const graphic = graphicText(parent, "div", "balkhash-water", "");

  graphicText(graphic, "strong", "balkhash-highlight", data.highlight);
  graphicText(graphic, "strong", "balkhash-water-caption", data.caption);
  graphicText(graphic, "div", "balkhash-bar-title", data.barTitle);

  const bar = graphicText(graphic, "div", "balkhash-bar", "");
  bar.setAttribute("aria-hidden", "true");
  const labels = graphicText(graphic, "div", "balkhash-bar-labels", "");

  for (const { label, value } of data.parts) {
    const segment = graphicText(bar, "span", "", "");
    segment.style.flexGrow = String(value);

    graphicText(labels, "span", "", `${label} (${value}%)`);
  }

  graphicText(graphic, "p", "balkhash-source", data.source);
}

function graphicText(parent, tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

function appendAreaLoss(parent, data) {
  const remaining = data.after.area / data.before.area;
  const format = new Intl.NumberFormat("fr-FR");

  const graphic = graphicText(parent, "div", "aral-area", "");
  const summary = graphicText(graphic, "div", "aral-area-summary", "");

  graphicText(
    summary,
    "strong",
    "aral-percent",
    `−${Math.round((1 - remaining) * 100)}%`,
  );
  graphicText(summary, "p", "aral-area-caption", data.caption);

  const years = graphicText(summary, "div", "aral-years", "");

  for (const { year, area } of [data.before, data.after]) {
    const column = graphicText(years, "div", "aral-year-column", "");
    graphicText(column, "span", "aral-year", year);
    graphicText(column, "strong", "aral-value", format.format(area));
    graphicText(column, "span", "aral-unit", data.unit);
  }

  const pie = graphicText(graphic, "div", "aral-pie", "");
  pie.style.setProperty("--remaining-angle", `${remaining * 360}deg`);
  pie.setAttribute("aria-hidden", "true");
  graphicText(pie, "span", "aral-pie-lost", data.lostLabel);
  graphicText(pie, "span", "aral-pie-remaining", data.remainingLabel);
}

function appendShoreline(parent, data) {
  const graphic = graphicText(parent, "div", "aral-shoreline", "");

  graphicText(graphic, "h3", "aral-shoreline-title", data.title);
  graphicText(graphic, "strong", "aral-distance", data.distance);
  graphicText(graphic, "span", "aral-distance-unit", data.unit);

  const arrow = graphicText(graphic, "div", "aral-arrow", "");
  arrow.setAttribute("aria-hidden", "true");

  graphicText(graphic, "p", "aral-shoreline-caption", data.caption);
}

function setPanel(open) {
  panel.classList.toggle("collapsed", !open);
  panelInner.inert = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? copy.collapse : copy.expand);
}

toggle.addEventListener("click", () => {
  setPanel(panel.classList.contains("collapsed"));
  if (selected) centerSelected(300);
});

search.addEventListener("input", () => {
  if (selected) closeLake({ restoreFocus: false, resetSearch: false });
  filterLakes();
});
search.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const first = lakes.find((lake) => !lake.item.hidden);
  if (first) selectLake(first, first.item.firstElementChild);
});

function zoomBy(factor) {
  const currentCamera = { ...camera };
  if (selected) closeLake({ restoreFocus: false, resetSearch: true });
  const z = Math.max(
    baseCamera().z,
    Math.min(maxScale, currentCamera.z * factor),
  );
  if (z === baseCamera().z) {
    camera = baseCamera();
  } else {
    const x = viewport.clientWidth / 2;
    const y = viewport.clientHeight / 2;
    camera = {
      x: x - ((x - currentCamera.x) * z) / currentCamera.z,
      y: y - ((y - currentCamera.y) * z) / currentCamera.z,
      z,
    };
  }
  applyCamera(300);
}

zoomIn.addEventListener("click", () => zoomBy(1.45));
zoomOut.addEventListener("click", () => zoomBy(1 / 1.45));

viewport.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || event.target.closest("button, article") || selected)
    return;
  drag = {
    x: event.clientX - camera.x,
    y: event.clientY - camera.y,
    pointer: event.pointerId,
  };
  viewport.setPointerCapture(event.pointerId);
  viewport.classList.add("dragging");
});
viewport.addEventListener("pointermove", (event) => {
  if (event.pointerId !== drag?.pointer) return;
  camera.x = Math.max(
    viewport.clientWidth - 6259 * camera.z,
    Math.min(0, event.clientX - drag.x),
  );
  camera.y = Math.max(
    viewport.clientHeight - 4121 * camera.z,
    Math.min(0, event.clientY - drag.y),
  );
  applyCamera(0);
});
viewport.addEventListener("lostpointercapture", () => {
  drag = null;
  viewport.classList.remove("dragging");
});

function updateLayout() {
  if (selected) {
    centerSelected(0);
  } else {
    camera = baseCamera();
    applyCamera(0);
  }
}

compact.addEventListener("change", () => setPanel(!compact.matches));
setLanguage(preferredLanguage());
setPanel(!compact.matches);
new ResizeObserver(updateLayout).observe(viewport);
updateLayout();

for (const trigger of document.querySelectorAll("[data-info]")) {
  trigger.addEventListener("click", () => {
    const info = copy.info[trigger.dataset.info];
    infoDialog.dataset.kind = trigger.dataset.info;
    document.getElementById("info-title").textContent = info.title;
    const body = document.getElementById("info-text");
    body.replaceChildren();
    for (const paragraph of info.paragraphs) {
      const line = document.createElement("p");
      if (Array.isArray(paragraph)) {
        const [lead, description] = paragraph;
        const accent = document.createElement("strong");
        accent.textContent = lead;
        line.append(accent, ` — ${description}`);
      } else {
        line.textContent = paragraph;
      }
      body.append(line);
    }
    infoDialog.showModal();
  });
}

function closeInfo() {
  if (!infoDialog.open || infoDialog.classList.contains("leaving")) return;
  if (reducedMotion.matches) {
    infoDialog.close();
    return;
  }
  infoDialog.classList.add("leaving");
  const animation = infoDialog.querySelector(".info-card").animate(
    [
      { opacity: 1, transform: "translateY(0)" },
      { opacity: 0, transform: "translateY(-12px)" },
    ],
    { duration: 300, easing: "ease-out" },
  );
  animation.onfinish = () => {
    infoDialog.classList.remove("leaving");
    infoDialog.close();
  };
}
infoDialog.querySelector(".close-info").addEventListener("click", closeInfo);
infoDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeInfo();
});
infoDialog.addEventListener("click", (event) => {
  if (event.target === infoDialog) closeInfo();
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (languageMenu.open) {
    languageMenu.open = false;
    languageSummary.focus();
  } else if (selected && !infoDialog.open) {
    closeLake();
  }
});

for (const link of document.querySelectorAll(".map-link, .back")) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    cancelAnimationFrame(scrollAnimation);
    const target = document.querySelector(link.hash);
    const start = window.scrollY;
    const distance = target.getBoundingClientRect().top;
    const begin = performance.now();
    history.replaceState(null, "", link.hash);
    const animateScroll = (now) => {
      const progress = reducedMotion.matches
        ? 1
        : Math.min(1, (now - begin) / 300);
      window.scrollTo(0, start + distance * (1 - (1 - progress) ** 3));
      if (progress < 1) {
        scrollAnimation = requestAnimationFrame(animateScroll);
      } else {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    };
    scrollAnimation = requestAnimationFrame(animateScroll);
  });
}
