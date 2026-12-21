const brandPalette = {
  background: "#0a1333",
  backgroundEnd: "#2b4384",
  text: "#e6e9fa",
  muted: "#b6c4eb",
  highlight: "#a4e6ed",
  rule: "rgba(207, 220, 255, .18)",
  logo: "./assets/faro-logo-light.png",
};

const gradientPositions = {
  "top-left": { x: 260, y: 320 },
  "top-center": { x: 540, y: 320 },
  "top-right": { x: 920, y: 320 },
  "center-left": { x: 260, y: 700 },
  center: { x: 540, y: 700 },
  "center-right": { x: 800, y: 580 },
  "bottom-left": { x: 260, y: 1030 },
  "bottom-center": { x: 540, y: 1030 },
  "bottom-right": { x: 920, y: 1030 },
};

const iconPaths = {
  lighthouse: '<path d="M12 2v3M7 8a5 5 0 0 1 10 0M8 8h8l1.5 3h-11L8 8ZM7 11l-2 8a1.5 1.5 0 0 0 1.5 1.8h11A1.5 1.5 0 0 0 19 19l-2-8M4 13h16M3 22h18M9 15v4m6-4v4"/>',
  bulb: '<path d="M9 18h6M10 22h4M8.2 14.5A7 7 0 1 1 15.8 14.5c-.9.7-1.3 1.4-1.5 2.5h-4.6c-.2-1.1-.6-1.8-1.5-2.5Z"/><path d="M10 9a2 2 0 0 1 2-2"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  people: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  balance: '<path d="M12 3v18M5 7h14M5 7l-4 8h8L5 7Zm14 0-4 8h8l-4-8ZM8 21h8"/>',
  cycle: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  chart: '<path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 5-6"/>',
  network: '<circle cx="12" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/><path d="m10.5 7.7-4 8.6m7-8.6 4 8.6M8 19h8"/>',
  sparkle: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>',
  document: '<path d="M7 3h7l5 5v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v6h5M8 13h8M8 17h8"/>',
  key: '<circle cx="8" cy="15" r="5"/><path d="m12 11 8-8M17 6l2 2M14 9l2 2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  heart: '<path d="M20.8 8.7c0 5.2-8.8 11.3-8.8 11.3S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M8 10.5h5"/>',
  personCheck: '<circle cx="9" cy="7" r="4"/><path d="M2.5 21v-2a6.5 6.5 0 0 1 10-5.5M15 19l2.5 2.5L22 16"/>',
};

const largeIllustrationPaths = {
  lighthouse: '<path d="M12 1v6M6 13a6 6 0 0 1 12 0M4 13h16M6 13v4.5m4-4.5v4.5m4-4.5v4.5m4-4.5v4.5M7 22l-2 20m12-20 2 20M3 42h18"/><rect x="3" y="17.5" width="18" height="4.5" rx="1"/>',
  shield: '<path d="m12 2 8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3Z" fill="url(#background)"/>',
};

const form = document.querySelector("#post-form");
const card = document.querySelector("#post-card");
const logo = document.querySelector("#post-logo");
const content = document.querySelector("#post-content");
const counter = document.querySelector("#post-counter");
const dots = document.querySelector("#slide-dots");
const previousButton = document.querySelector(".previous");
const nextButton = document.querySelector(".next");
const downloadButton = document.querySelector("#download-button");
const exportStatus = document.querySelector("#export-status");
const addSlideButton = document.querySelector("#add-slide");
const slideCountLabel = document.querySelector("#slide-count-label");
const slideCountTag = document.querySelector("#slide-count-tag");
const exportLabel = document.querySelector("#export-label");
const moveTarget = document.querySelector("#move-target");
const verticalPosition = document.querySelector("#vertical-position");
const verticalPositionValue = document.querySelector("#vertical-position-value");
const horizontalPosition = document.querySelector("#horizontal-position");
const horizontalPositionValue = document.querySelector("#horizontal-position-value");
const measureContext = document.createElement("canvas").getContext("2d");
let slideEditors = [...document.querySelectorAll(".slide-editor")];
const additionalIcons = [
  ["lock", "Candado"], ["target", "Objetivo"], ["chart", "Gráfico"],
  ["network", "Red"], ["sparkle", "Destello"], ["document", "Documento"],
  ["key", "Llave"], ["globe", "Globo"], ["heart", "Corazón"],
];
const iconLabels = [
  ["none", "Sin ícono"], ["lighthouse", "Faro"], ["bulb", "Idea"],
  ["shield", "Escudo"], ["people", "Personas"], ["balance", "Balance"],
  ["cycle", "Ciclo"], ["check", "Check"], ...additionalIcons,
];

let slides = [];
let currentSlide = 0;
let currentPalette = brandPalette;
let pointerDrag = null;

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function keepArticlesTogether(value) {
  return value.replace(
    /\b(el|la|los|las|un|una|unos|unas|al|del)[ \t]+(?=[A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/giu,
    "$1\u00a0",
  );
}

function getPalette() {
  return brandPalette;
}

function updateSuggestions(editor, slide) {
  const suggestion = editor.querySelector(".slide-suggestion");
  const titleLength = slide.title.trim().length;
  const bodyLength = slide.body.trim().length;
  const notes = [];
  const listLength = slide.body.split("\n").filter((item) => item.trim()).length;

  if (titleLength > 62) notes.push("El título es largo; intenta dejar una sola idea para facilitar la lectura.");
  if (bodyLength > 180) notes.push("El texto es extenso; podrías resumirlo o dividirlo en otra lámina.");
  if (slide.layout === "final" && bodyLength > 135) notes.push("En el cierre, un texto breve deja más espacio a los cuatro íconos.");
  if (slide.layout === "list" && listLength > 5) notes.push("Un listado de cinco puntos o menos suele ser más fácil de leer.");
  if (!titleLength) notes.push("Agrega un título breve para completar esta lámina.");
  suggestion.textContent = notes.join(" ");
}

function getListItems(body) {
  return body.split("\n").map((item) => item.trim()).filter(Boolean);
}

function getVerticalOffsets(editor) {
  return editor.dataset.verticalOffsets ? JSON.parse(editor.dataset.verticalOffsets) : {};
}

function getElementOffset(offsets, id) {
  const saved = offsets[id];
  if (typeof saved === "number") return { x: 0, y: saved };
  return { x: Number(saved?.x || 0), y: Number(saved?.y || 0) };
}

function readSlides() {
  slideEditors = [...form.querySelectorAll(".slide-editor")];
  slides = slideEditors.map((editor) => {
    const read = (field) => editor.querySelector(`[data-field="${field}"]`).value.trim();
    const listIconEditor = editor.querySelector(".list-icon-editor");
    const illustrationEditor = editor.querySelector(".illustration-editor");
    const slide = {
      layout: read("layout"),
      title: read("title").replace(/[ \t]+/g, " "),
      highlight: read("highlight"),
      body: read("body"),
      icon: read("icon"),
      listIcons: listIconEditor
        ? [...listIconEditor.querySelectorAll("select")].map((select) => select.value)
        : [],
      largeIllustration: illustrationEditor?.querySelector('[data-field="largeIllustration"]').checked ?? false,
      illustrationIcons: illustrationEditor
        ? [...illustrationEditor.querySelectorAll('[data-field^="illustrationIcon"]')].map((select) => select.value)
        : [],
      verticalOffsets: getVerticalOffsets(editor),
      weight: read("weight"),
      gradientPosition: read("gradientPosition"),
    };
    updateSuggestions(editor, slide);
    editor.querySelector(".slide-kind").textContent = {
      cover: "Carátula",
      text: "Título y texto",
      list: "Listado",
      final: "Cierre",
    }[slide.layout];
    return slide;
  });
}

function syncListIconEditor(editor, slide, iconSelect) {
  let container = editor.querySelector(".list-icon-editor");
  if (!container) {
    container = document.createElement("div");
    container.className = "list-icon-editor";
    editor.querySelector('[data-field="body"]').closest("label").after(container);
  }
  container.hidden = slide.layout !== "list";

  let heading = container.querySelector(".list-icon-heading");
  if (!heading) {
    heading = document.createElement("p");
    heading.className = "list-icon-heading";
    heading.textContent = "Ícono para cada elemento";
  }
  const items = getListItems(slide.body);
  const rows = [...container.querySelectorAll(".list-icon-field")];
  if (rows.length !== items.length || (!items.length && !container.querySelector(".list-icon-empty"))) {
    container.replaceChildren(heading);
    if (!items.length) {
      const emptyState = document.createElement("p");
      emptyState.className = "list-icon-empty";
      emptyState.textContent = "Agrega elementos para asignarles íconos.";
      container.append(emptyState);
      return;
    }

    items.forEach((item, index) => {
      const row = document.createElement("label");
      row.className = "list-icon-field";
      const label = document.createElement("span");
      label.textContent = `${index + 1}. ${item}`;
      const select = document.createElement("select");
      select.setAttribute("aria-label", `Ícono para ${item}`);
      [...iconSelect.options].forEach((sourceOption) => {
        const option = document.createElement("option");
        option.value = sourceOption.value;
        option.textContent = sourceOption.textContent;
        select.append(option);
      });
      select.value = slide.listIcons[index] ?? slide.icon;
      row.append(label, select);
      container.append(row);
    });
    return;
  }

  rows.forEach((row, index) => {
    row.querySelector("span").textContent = `${index + 1}. ${items[index]}`;
    row.querySelector("select").setAttribute("aria-label", `Ícono para ${items[index]}`);
  });
}

function syncIllustrationEditor(editor, slide) {
  let container = editor.querySelector(".illustration-editor");
  if (!container) {
    container = document.createElement("div");
    container.className = "illustration-editor";
    editor.querySelector('[data-field="body"]').closest("label").after(container);

    const toggleLabel = document.createElement("label");
    toggleLabel.className = "illustration-toggle";
    const toggle = document.createElement("input");
    toggle.type = "checkbox";
    toggle.dataset.field = "largeIllustration";
    const toggleText = document.createElement("span");
    toggleText.textContent = "Agregar ilustración grande opcional";
    toggleLabel.append(toggle, toggleText);
    container.append(toggleLabel);

    const choices = document.createElement("div");
    choices.className = "illustration-choices";
    [0, 1].forEach((index) => {
      const label = document.createElement("label");
      label.textContent = `Ícono grande ${index + 1}`;
      const select = document.createElement("select");
      select.dataset.field = `illustrationIcon${index}`;
      iconLabels.forEach(([value, name]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = name;
        select.append(option);
      });
      label.append(select);
      choices.append(label);
    });
    container.append(choices);
  }

  const enabled = slide.largeIllustration && ["cover", "text"].includes(slide.layout);
  container.hidden = !["cover", "text"].includes(slide.layout);
  const toggle = container.querySelector('[data-field="largeIllustration"]');
  toggle.checked = slide.largeIllustration;
  const choices = container.querySelector(".illustration-choices");
  choices.hidden = !enabled;
  container.querySelectorAll('[data-field^="illustrationIcon"]').forEach((select, index) => {
    select.value = slide.illustrationIcons[index] ?? (index === 0 ? "lighthouse" : "shield");
  });
}

function applyPalette(slide) {
  currentPalette = getPalette();
  card.dataset.layout = slide.layout;
  content.dataset.layout = slide.layout;
  card.style.setProperty("--card-bg", currentPalette.background);
  card.style.setProperty("--card-bg-end", currentPalette.backgroundEnd);
  card.style.setProperty("--card-text", currentPalette.text);
  card.style.setProperty("--card-muted", currentPalette.muted);
  card.style.setProperty("--card-highlight", currentPalette.highlight);
  card.style.setProperty("--card-rule", currentPalette.rule);
  card.style.setProperty("--title-weight", slide.weight);
  logo.src = currentPalette.logo;
}

function renderSlide() {
  const slide = slides[currentSlide];
  if (!slide) return;
  applyPalette(slide);
  slideEditors.forEach((editor, index) => {
    editor.hidden = index !== currentSlide;
    editor.open = index === currentSlide;
  });
  syncSlideEditorControls();
  content.innerHTML = createSlideSvg(slide, currentSlide, currentPalette);
  syncMoveControls();
  counter.textContent = currentSlide === 0
    ? "DESLIZA →"
    : `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  dots.replaceChildren(...slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `slide-dot${index === currentSlide ? " active" : ""}`;
    dot.setAttribute("aria-label", `Ir a la lámina ${index + 1}`);
    dot.setAttribute("aria-current", index === currentSlide ? "step" : "false");
    dot.addEventListener("click", () => {
      currentSlide = index;
      renderSlide();
    });
    return dot;
  }));
}

function syncSlideEditorControls() {
  slideEditors = [...form.querySelectorAll(".slide-editor")];
  slideEditors.forEach((editor, index) => {
    editor.dataset.slideIndex = String(index);
    editor.hidden = index !== currentSlide;
    editor.open = index === currentSlide;
    editor.querySelector("summary span:first-child").textContent = `Lámina ${index + 1}`;

    const iconSelect = editor.querySelector('[data-field="icon"]');
    iconSelect.closest("label").hidden = slides[index].layout === "final" ||
      slides[index].layout === "list" || slides[index].largeIllustration;
    iconLabels.slice(1).forEach(([value, label]) => {
      if ([...iconSelect.options].some((option) => option.value === value)) return;
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      iconSelect.append(option);
    });
    syncListIconEditor(editor, slides[index], iconSelect);
    syncIllustrationEditor(editor, slides[index]);

    let removeButton = editor.querySelector(".delete-slide");
    if (!removeButton) {
      removeButton = document.createElement("button");
      removeButton.className = "delete-slide";
      removeButton.type = "button";
      removeButton.textContent = "Eliminar esta lámina";
      editor.querySelector(".slide-fields").prepend(removeButton);
    }
    removeButton.disabled = slideEditors.length <= 2;
  });
  addSlideButton.disabled = slideEditors.length >= 10;
  slideCountLabel.textContent = `${slideEditors.length} láminas · editable`;
  slideCountTag.textContent = `${slideEditors.length} LÁMINAS · 4:5`;
  exportLabel.textContent = `Exportar las ${slideEditors.length} láminas (.ZIP)`;
}

function svgIcon(name, x, y, size, color, strokeWidth = 1.6, paths = iconPaths[name]) {
  if (!paths) return "";
  const scale = size / 24;
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="${strokeWidth / scale}" stroke-linecap="round" stroke-linejoin="round">${paths}</g>`;
}

function largeIllustrationIcon(name, x, y, size, color) {
  return svgIcon(name, x, y, size, color, 8, largeIllustrationPaths[name] || iconPaths[name]);
}

function movableSvg(id, markup, offsets, label) {
  const { x, y } = getElementOffset(offsets, id);
  return `<g class="movable-element" data-move-id="${escapeHTML(id)}" tabindex="0" role="button" aria-label="Mover ${escapeHTML(label)}" aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight" transform="translate(${x} ${y})">${markup}</g>`;
}

function clampMoveOffset(element, { x, y }) {
  const bounds = element.getBBox();
  return {
    x: Math.max(24 - bounds.x, Math.min(x, 1056 - bounds.x - bounds.width)),
    y: Math.max(24 - bounds.y, Math.min(y, 1326 - bounds.y - bounds.height)),
  };
}

function saveElementOffset(element, axis, offset) {
  const id = element.dataset.moveId;
  const editor = slideEditors[currentSlide];
  if (!id || !editor || (axis === "x" && !id.startsWith("illustration-icon-"))) return;
  const offsets = getVerticalOffsets(editor);
  const current = getElementOffset(offsets, id);
  const next = { ...current, [axis]: offset };
  offsets[id] = next;
  editor.dataset.verticalOffsets = JSON.stringify(offsets);
  if (slides[currentSlide]) slides[currentSlide].verticalOffsets = offsets;
  element.setAttribute("transform", `translate(${next.x} ${next.y})`);
  if (moveTarget.value === id) updatePositionControls(next);
}

function updatePositionControls({ x, y }) {
  verticalPosition.value = String(Math.round(y));
  verticalPositionValue.textContent = `${Math.round(y)} px`;
  horizontalPosition.value = String(Math.round(x));
  horizontalPositionValue.textContent = `${Math.round(x)} px`;
}

function syncMoveControls(selectedId = moveTarget.value) {
  const elements = [...content.querySelectorAll("[data-move-id]")];
  moveTarget.replaceChildren(...elements.map((element) => {
    const option = document.createElement("option");
    option.value = element.dataset.moveId;
    option.textContent = element.getAttribute("aria-label").replace(/^Mover /, "").replace(/ verticalmente$/, "");
    return option;
  }));
  const selection = elements.find((element) => element.dataset.moveId === selectedId) ||
    elements.find((element) => element.dataset.moveId === "body") ||
    elements[0];
  if (!selection) {
    verticalPosition.disabled = true;
    horizontalPosition.disabled = true;
    return;
  }
  verticalPosition.disabled = false;
  horizontalPosition.disabled = !selection.dataset.moveId.startsWith("illustration-icon-");
  const bounds = selection.getBBox();
  verticalPosition.min = String(Math.ceil(24 - bounds.y));
  verticalPosition.max = String(Math.floor(1326 - bounds.y - bounds.height));
  horizontalPosition.min = String(Math.ceil(24 - bounds.x));
  horizontalPosition.max = String(Math.floor(1056 - bounds.x - bounds.width));
  moveTarget.value = selection.dataset.moveId;
  updatePositionControls(getElementOffset(slides[currentSlide].verticalOffsets, selection.dataset.moveId));
}

function setSelectedPosition(axis, value) {
  const selectedId = moveTarget.value;
  const element = [...content.querySelectorAll("[data-move-id]")]
    .find((candidate) => candidate.dataset.moveId === selectedId);
  if (!element) return;
  const offset = clampMoveOffset(element, {
    ...getElementOffset(getVerticalOffsets(slideEditors[currentSlide]), selectedId),
    [axis]: Number(value),
  });
  saveElementOffset(element, axis, offset[axis]);
}

function startVerticalDrag(event) {
  if (event.button !== 0 || event.target.closest("select, input, textarea, button")) return;
  const element = event.target.closest("[data-move-id]");
  const svg = event.target.closest(".post-artwork");
  if (!element || !svg) return;
  event.preventDefault();
  syncMoveControls(element.dataset.moveId);
  const offset = getElementOffset(
    getVerticalOffsets(slideEditors[currentSlide]),
    element.dataset.moveId,
  );
  pointerDrag = {
    element,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    startOffset: offset,
    scaleX: 1080 / svg.getBoundingClientRect().width,
    scaleY: 1350 / svg.getBoundingClientRect().height,
  };
  element.setPointerCapture?.(event.pointerId);
}

function moveVertically(event) {
  if (!pointerDrag || event.pointerId !== pointerDrag.pointerId) return;
  const { element, startX, startY, startOffset, scaleX, scaleY } = pointerDrag;
  const nextOffset = clampMoveOffset(element, {
    x: startOffset.x + (event.clientX - startX) * scaleX,
    y: startOffset.y + (event.clientY - startY) * scaleY,
  });
  saveElementOffset(element, "x", nextOffset.x);
  saveElementOffset(element, "y", nextOffset.y);
}

function finishVerticalDrag(event) {
  if (pointerDrag && event.pointerId !== pointerDrag.pointerId) return;
  pointerDrag = null;
}

function nudgeMovableElement(event) {
  const element = event.target.closest("[data-move-id]");
  const axes = { ArrowUp: ["y", -1], ArrowDown: ["y", 1], ArrowLeft: ["x", -1], ArrowRight: ["x", 1] };
  const direction = axes[event.key];
  if (!element || !direction) return;
  if (direction[0] === "x" && !element.dataset.moveId.startsWith("illustration-icon-")) return;
  event.preventDefault();
  const editor = slideEditors[currentSlide];
  const offsets = getElementOffset(getVerticalOffsets(editor), element.dataset.moveId);
  const step = event.shiftKey ? 24 : 8;
  const [axis, sign] = direction;
  const next = clampMoveOffset(element, { ...offsets, [axis]: offsets[axis] + sign * step });
  saveElementOffset(element, axis, next[axis]);
}

function svgTitleLine(line, title, highlight, color, accent) {
  const phraseStart = highlight ? title.toLocaleLowerCase().indexOf(highlight.toLocaleLowerCase()) : -1;
  const phraseEnd = phraseStart < 0 ? -1 : phraseStart + highlight.length;
  const lineEnd = line.start + line.text.length;
  const start = Math.max(line.start, phraseStart);
  const end = Math.min(lineEnd, phraseEnd);
  if (start >= end) return escapeHTML(line.text);

  const before = line.text.slice(0, start - line.start);
  const selected = line.text.slice(start - line.start, end - line.start);
  const after = line.text.slice(end - line.start);
  return `${escapeHTML(before)}<tspan fill="${accent}" font-style="italic">${escapeHTML(selected)}</tspan>${escapeHTML(after)}`;
}

function svgText(lines, x, y, lineHeight, fontSize, weight, color, fontFamily, title, highlight, accent) {
  return `<text fill="${color}" font-family="${fontFamily}" font-size="${fontSize}" font-weight="${weight}">${lines.map((line, index) => {
    const text = title
      ? svgTitleLine(line, title, highlight, color, accent)
      : escapeHTML(line.text);
    return `<tspan x="${x}" y="${y + index * lineHeight}">${text}</tspan>`;
  }).join("")}</text>`;
}

function layoutBodyText(text, width, maxFontSize, minFontSize, bottomY, minTopY) {
  for (let fontSize = maxFontSize; fontSize >= minFontSize; fontSize -= 1) {
    const lineHeight = Math.round(fontSize * 1.4);
    measureContext.font = `300 ${fontSize}px Barlow, sans-serif`;
    const lines = wrapText(measureContext, keepArticlesTogether(text), width);
    const y = bottomY - (lines.length - 1) * lineHeight;
    if (y - fontSize * 0.8 >= minTopY || fontSize === minFontSize) {
      return { lines, fontSize, lineHeight, y };
    }
  }
  return { lines: [], fontSize: minFontSize, lineHeight: minFontSize * 1.4, y: bottomY };
}

function createSlideSvg(slide, index, palette) {
  const layout = slide.layout;
  const isFinal = layout === "final";
  const hasLargeIllustration = slide.largeIllustration && ["cover", "text"].includes(layout);
  const hasTitleIcon = slide.icon !== "none" && (layout === "cover" || layout === "text") && !hasLargeIllustration;
  const hasBodyIcon = slide.icon !== "none" && layout !== "list" && !isFinal && !hasTitleIcon && !hasLargeIllustration;
  const contentX = 88;
  const contentWidth = hasLargeIllustration ? 540 : 900;
  const gradientPosition = gradientPositions[slide.gradientPosition] || gradientPositions["center-right"];
  const title = keepArticlesTogether(slide.title);
  const headingSize = layout === "list" ? 77 : isFinal ? 78 : 83;
  const headingLineHeight = layout === "list" ? 91 : 90;
  measureContext.font = `${slide.weight} ${headingSize}px Barlow, sans-serif`;
  const titleLines = wrapText(measureContext, title, contentWidth);
  let titleY = (layout === "cover" ? 455 : isFinal ? 500 : layout === "list" ? 410 : 435) + 48;
  let header = "";

  if (layout === "text") {
    header = `<text x="${contentX}" y="360" fill="${palette.muted}" font-family="Montserrat, sans-serif" font-size="24" font-weight="600" letter-spacing="3">IDEA CLAVE</text>`;
  }

  const titleIconMarkup = hasTitleIcon
    ? svgIcon(
      slide.icon,
      contentX,
      layout === "text" ? 280 : titleY - headingSize * 0.8 - 68,
      44,
      palette.highlight,
    )
    : "";
  const titleIcon = titleIconMarkup
    ? movableSvg("icon", titleIconMarkup, slide.verticalOffsets, "ícono")
    : "";
  const titleMarkup = svgText(
    titleLines,
    contentX,
    titleY,
    headingLineHeight,
    headingSize,
    slide.weight,
    palette.text,
    "Barlow, sans-serif",
    title,
    keepArticlesTogether(slide.highlight),
    palette.highlight,
  );
  const ruleY = layout === "list"
    ? titleY + titleLines.length * headingLineHeight + 20
    : titleY + (titleLines.length - 1) * headingLineHeight + (layout === "cover" ? 80 : 58);
  const rule = isFinal
    ? ""
    : `<line x1="${contentX}" y1="${ruleY}" x2="${contentX + 112}" y2="${ruleY}" stroke="${palette.muted}" stroke-opacity=".65" stroke-width="2"/>`;
  const titleBlock = movableSvg("title", `${header}${titleMarkup}${rule}`, slide.verticalOffsets, "título");
  let contentMarkup = "";

  if (isFinal) {
    const titleBottom = titleY + (titleLines.length - 1) * headingLineHeight + headingSize;
    const bodyLayout = layoutBodyText(slide.body, 900, 36, 24, 810, titleBottom + 32);
    const bodyMarkup = movableSvg(
      "body",
      svgText(bodyLayout.lines, 88, bodyLayout.y, bodyLayout.lineHeight, bodyLayout.fontSize, 300, palette.muted, "Barlow, sans-serif"),
      slide.verticalOffsets,
      "texto",
    );
    const values = [
      ["shield", "Confianza"],
      ["balance", "Ética"],
      ["search", "Transparencia"],
      ["personCheck", "Responsabilidad"],
    ];
    const slotWidth = 904 / values.length;
    const iconSize = 44;
    const icons = values.map(([icon, label], itemIndex) => {
      const center = 88 + slotWidth * (itemIndex + 0.5);
      const itemMarkup = `${svgIcon(icon, center - iconSize / 2, 915, iconSize, palette.text)}<text x="${center}" y="1000" text-anchor="middle" fill="${palette.muted}" font-family="Barlow, sans-serif" font-size="24">${label}</text>`;
      return movableSvg(`icon-${itemIndex}`, itemMarkup, slide.verticalOffsets, `${label}`);
    }).join("");
    contentMarkup = `${bodyMarkup}<line x1="88" y1="865" x2="992" y2="865" stroke="${palette.rule}" stroke-width="2"/>${icons}`;
  } else if (layout === "list") {
    const items = getListItems(slide.body).map((item) => keepArticlesTogether(item));
    const listBottom = 1080;
    const listTop = ruleY + 26;
    let itemSize = items.length > 5 ? 31 : 37;
    let itemLineHeight;
    let dividerGap;
    let rowGap;
    let rows;
    let totalHeight;

    do {
      itemLineHeight = Math.round(itemSize * 1.4);
      dividerGap = itemSize <= 24 ? Math.max(12, Math.round(itemSize * 0.65)) : Math.max(16, Math.round(itemSize * 0.9));
      rowGap = itemSize <= 24
        ? Math.max(12, Math.round(itemSize * 0.8) + 8)
        : Math.max(20, Math.round(itemSize * 1.4));
      measureContext.font = `${slide.weight} ${itemSize}px Barlow, sans-serif`;
      rows = items.map((item) => wrapText(measureContext, item, 810));
      totalHeight = rows.reduce((height, itemLines, itemIndex) => {
        const textHeight = (itemLines.length - 1) * itemLineHeight;
        return height + textHeight + (itemIndex < rows.length - 1 ? dividerGap + rowGap : 0);
      }, 0);
      if (listBottom - totalHeight - itemSize * 0.8 >= listTop || itemSize === 18) break;
      itemSize -= 1;
    } while (itemSize >= 18);

    let y = listBottom - totalHeight;
    contentMarkup = rows.map((itemLines, itemIndex) => {
      const markerSize = Math.min(24, itemSize);
      const iconSize = Math.max(18, Math.round(itemSize * 1.05));
      const itemIcon = slide.listIcons[itemIndex] ?? slide.icon;
      const marker = itemIcon === "none"
        ? `<text x="88" y="${y}" fill="${palette.muted}" font-family="Montserrat, sans-serif" font-size="${markerSize}">${String(itemIndex + 1).padStart(2, "0")}</text>`
        : svgIcon(itemIcon, 88, y - iconSize * 0.85, iconSize, palette.highlight);
      const text = svgText(itemLines, 155, y, itemLineHeight, itemSize, slide.weight, palette.muted, "Barlow, sans-serif");
      const lastLineY = y + (itemLines.length - 1) * itemLineHeight;
      const divider = itemIndex < rows.length - 1
        ? `<line x1="88" y1="${lastLineY + dividerGap}" x2="992" y2="${lastLineY + dividerGap}" stroke="${palette.rule}" stroke-width="2"/>`
        : "";
      y = lastLineY + dividerGap + rowGap;
      const movableMarker = movableSvg(
        `list-icon-${itemIndex}`,
        marker,
        slide.verticalOffsets,
        `ícono del elemento ${itemIndex + 1}`,
      );
      const movableText = movableSvg(
        `list-item-${itemIndex}`,
        `${text}${divider}`,
        slide.verticalOffsets,
        `texto del elemento ${itemIndex + 1}`,
      );
      return `${movableMarker}${movableText}`;
    }).join("");
    if (!items.length) contentMarkup = `<text x="88" y="${listBottom}" fill="${palette.muted}" font-family="Barlow, sans-serif" font-size="36">Agrega elementos, uno por línea.</text>`;
  } else if (slide.body) {
    const bodyX = hasBodyIcon && !hasLargeIllustration ? 160 : contentX;
    const bodyWidth = hasLargeIllustration ? 520 : 1080 - bodyX - 88;
    const iconSize = 44;
    const minBodyTop = ruleY + 38;
    const bodyBottom = layout === "cover" ? 1030 : 1110;
    const bodyLayout = layoutBodyText(slide.body, bodyWidth, layout === "cover" ? 36 : 39, 24, bodyBottom, minBodyTop);
    const bodyMarkup = movableSvg(
      "body",
      svgText(bodyLayout.lines, bodyX, bodyLayout.y, bodyLayout.lineHeight, bodyLayout.fontSize, 300, palette.muted, "Barlow, sans-serif"),
      slide.verticalOffsets,
      "texto",
    );
    const iconY = bodyLayout.y + ((bodyLayout.lines.length - 1) * bodyLayout.lineHeight) / 2 -
      bodyLayout.fontSize * 0.4 - iconSize / 2;
    const bodyIconMarkup = hasBodyIcon ? svgIcon(slide.icon, contentX, iconY, iconSize, palette.highlight) : "";
    const bodyIcon = bodyIconMarkup ? movableSvg("icon", bodyIconMarkup, slide.verticalOffsets, "ícono") : "";
    contentMarkup = `${bodyIcon}${bodyMarkup}`;
  }

  if (hasLargeIllustration) {
    const illustrationPositions = [
      { x: 620, y: 575, size: 290 },
      { x: 745, y: 760, size: 245 },
    ];
    const illustrationIcons = slide.illustrationIcons.map((icon, iconIndex) => {
      if (icon === "none") return "";
      const position = illustrationPositions[iconIndex];
      const markup = largeIllustrationIcon(icon, position.x, position.y, position.size, palette.text);
      return movableSvg(`illustration-icon-${iconIndex}`, markup, slide.verticalOffsets, `${iconLabels.find(([value]) => value === icon)?.[1] || "ícono"} grande`);
    }).join("");
    contentMarkup += illustrationIcons;
  }

  return `
    <svg class="post-artwork" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" role="img" aria-label="${escapeHTML(slide.title)}">
      <defs>
        <linearGradient id="background" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${palette.background}"/>
          <stop offset="42%" stop-color="${palette.background}"/>
          <stop offset="100%" stop-color="${palette.backgroundEnd}"/>
        </linearGradient>
        <radialGradient id="orb" gradientUnits="userSpaceOnUse" cx="${gradientPosition.x}" cy="${gradientPosition.y}" r="720">
          <stop offset="0%" stop-color="${palette.highlight}" stop-opacity=".1"/>
          <stop offset="25%" stop-color="${palette.highlight}" stop-opacity=".07"/>
          <stop offset="60%" stop-color="${palette.highlight}" stop-opacity=".02"/>
          <stop offset="100%" stop-color="${palette.highlight}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1080" height="1350" fill="url(#background)"/>
      <rect width="1080" height="1350" fill="url(#orb)"/>
      ${titleIcon}${titleBlock}${contentMarkup}
    </svg>`;
}

function refreshCarousel(previewIndex = currentSlide) {
  readSlides();
  currentSlide = Math.max(0, Math.min(previewIndex, slides.length - 1));
  renderSlide();
}

function moveSlide(direction) {
  currentSlide = (currentSlide + direction + slides.length) % slides.length;
  renderSlide();
}

function wrapText(context, text, maxWidth) {
  const lines = [];
  let line = "";
  let start = 0;
  let offset = 0;
  for (const paragraph of text.split("\n")) {
    if (!paragraph) {
      lines.push({ text: "", start: offset });
      offset += 1;
      continue;
    }
    for (const match of paragraph.matchAll(/\S+/g)) {
      const word = match[0];
      const candidate = line ? `${line} ${word}` : word;
      if (line && context.measureText(candidate).width > maxWidth) {
        lines.push({ text: line, start });
        line = word;
        start = offset + match.index;
      } else {
        if (!line) start = offset + match.index;
        line = candidate;
      }
    }
    if (line) {
      lines.push({ text: line, start });
      line = "";
    }
    offset += paragraph.length + 1;
  }
  return lines;
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("No se pudo crear una imagen JPG."));
    }, type, quality);
  });
}

function jpegWith300Dpi(bytes) {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error("El navegador no generó un JPG válido.");
  let offset = 2;
  while (offset + 4 < bytes.length && bytes[offset] === 0xff) {
    const marker = bytes[offset + 1];
    if (marker === 0xda || marker === 0xd9) break;
    const segmentLength = (bytes[offset + 2] << 8) | bytes[offset + 3];
    if (marker === 0xe0 && bytes[offset + 4] === 0x4a && bytes[offset + 5] === 0x46 &&
      bytes[offset + 6] === 0x49 && bytes[offset + 7] === 0x46 && bytes[offset + 8] === 0) {
      bytes[offset + 11] = 1;
      bytes[offset + 12] = 1;
      bytes[offset + 13] = 44;
      bytes[offset + 14] = 1;
      bytes[offset + 15] = 44;
      return bytes;
    }
    offset += segmentLength + 2;
  }

  const jfif = Uint8Array.from([
    0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00,
    0x01, 0x01, 0x01, 0x01, 0x2c, 0x01, 0x2c, 0x00, 0x00,
  ]);
  const result = new Uint8Array(bytes.length + jfif.length);
  result.set(bytes.subarray(0, 2));
  result.set(jfif, 2);
  result.set(bytes.subarray(2), 2 + jfif.length);
  return result;
}

async function renderSlideJpeg(slide, index) {
  const palette = getPalette();
  if (document.fonts?.ready) await document.fonts.ready;

  const artwork = new Image();
  const artworkUrl = URL.createObjectURL(new Blob(
    [createSlideSvg(slide, index, palette)],
    { type: "image/svg+xml;charset=utf-8" },
  ));
  artwork.src = artworkUrl;
  try {
    await artwork.decode();
  } finally {
    URL.revokeObjectURL(artworkUrl);
  }

  const brandLogo = new Image();
  brandLogo.src = palette.logo;
  await brandLogo.decode();

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const context = canvas.getContext("2d");
  context.drawImage(artwork, 0, 0, 1080, 1350);
  context.drawImage(brandLogo, 88, 137, 244, 157);

  context.fillStyle = palette.muted;
  context.font = "400 26px Montserrat, sans-serif";
  context.textAlign = "left";
  context.fillText("www.faroconfianzadigital.com", 88, 1252);
  context.textAlign = "right";
  context.fillText(
    index === 0 ? "DESLIZA →" : `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`,
    994,
    1252,
  );
  context.textAlign = "left";

  const jpg = await canvasToBlob(canvas, "image/jpeg", 0.96);
  return jpegWith300Dpi(new Uint8Array(await jpg.arrayBuffer()));
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function concatenate(parts, totalLength) {
  const result = new Uint8Array(totalLength);
  let offset = 0;
  parts.forEach((part) => {
    result.set(part, offset);
    offset += part.length;
  });
  return result;
}

function zipImages(files) {
  const encoder = new TextEncoder();
  const date = new Date();
  const zipDate = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  const zipTime = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  const localParts = [];
  const centralParts = [];
  let localSize = 0;
  let centralSize = 0;

  files.forEach((file) => {
    const name = encoder.encode(file.name);
    const checksum = crc32(file.data);
    const localHeader = new Uint8Array(30 + name.length);
    const local = new DataView(localHeader.buffer);
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0, true);
    local.setUint16(8, 0, true);
    local.setUint16(10, zipTime, true);
    local.setUint16(12, zipDate, true);
    local.setUint32(14, checksum, true);
    local.setUint32(18, file.data.length, true);
    local.setUint32(22, file.data.length, true);
    local.setUint16(26, name.length, true);
    local.setUint16(28, 0, true);
    localHeader.set(name, 30);
    localParts.push(localHeader, file.data);
    localSize += localHeader.length + file.data.length;

    const centralHeader = new Uint8Array(46 + name.length);
    const central = new DataView(centralHeader.buffer);
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    central.setUint16(6, 20, true);
    central.setUint16(8, 0, true);
    central.setUint16(10, 0, true);
    central.setUint16(12, zipTime, true);
    central.setUint16(14, zipDate, true);
    central.setUint32(16, checksum, true);
    central.setUint32(20, file.data.length, true);
    central.setUint32(24, file.data.length, true);
    central.setUint16(28, name.length, true);
    central.setUint16(30, 0, true);
    central.setUint16(32, 0, true);
    central.setUint16(34, 0, true);
    central.setUint16(36, 0, true);
    central.setUint32(38, 0, true);
    central.setUint32(42, localSize - localHeader.length - file.data.length, true);
    centralHeader.set(name, 46);
    centralParts.push(centralHeader);
    centralSize += centralHeader.length;
  });

  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(4, 0, true);
  endView.setUint16(6, 0, true);
  endView.setUint16(8, files.length, true);
  endView.setUint16(10, files.length, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, localSize, true);
  endView.setUint16(20, 0, true);
  return concatenate([...localParts, ...centralParts, end], localSize + centralSize + end.length);
}

async function exportCarousel() {
  if (downloadButton.disabled) return;
  const originalButton = downloadButton.innerHTML;
  downloadButton.disabled = true;
  exportStatus.textContent = "Preparando el carrusel…";

  try {
    readSlides();
    const files = [];
    for (let index = 0; index < slides.length; index += 1) {
      exportStatus.textContent = `Creando JPG ${index + 1} de ${slides.length}…`;
      const data = await renderSlideJpeg(slides[index], index);
      files.push({
        name: `FARO_Carrusel_${String(index + 1).padStart(2, "0")}.jpg`,
        data,
      });
    }

    const archive = zipImages(files);
    const url = URL.createObjectURL(new Blob([archive], { type: "application/zip" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "FARO_Carrusel.zip";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    exportStatus.textContent = `ZIP listo: ${files.length} JPG en orden, a 300 ppp.`;
  } catch (error) {
    console.error("No se pudo exportar el carrusel.", error);
    exportStatus.textContent = `No se pudo exportar: ${error.message}`;
  } finally {
    downloadButton.disabled = false;
    downloadButton.innerHTML = originalButton;
  }
}

function addSlide() {
  readSlides();
  if (slideEditors.length >= 10) {
    exportStatus.textContent = "Puedes incluir hasta 10 láminas.";
    return;
  }
  const clone = slideEditors[currentSlide].cloneNode(true);
  clone.dataset.verticalOffsets = "{}";
  const initialValues = {
    layout: "text",
    title: "Nueva idea",
    highlight: "",
    body: "Escribe aquí el contenido de esta lámina.",
    icon: "none",
    weight: "400",
    gradientPosition: "center-right",
  };
  Object.entries(initialValues).forEach(([field, value]) => {
    clone.querySelector(`[data-field="${field}"]`).value = value;
  });
  clone.querySelector(".list-icon-editor")?.replaceChildren();
  const illustrationEditor = clone.querySelector(".illustration-editor");
  if (illustrationEditor) {
    illustrationEditor.querySelector('[data-field="largeIllustration"]').checked = false;
    illustrationEditor.querySelector('[data-field="illustrationIcon0"]').value = "lighthouse";
    illustrationEditor.querySelector('[data-field="illustrationIcon1"]').value = "shield";
  }
  clone.querySelector(".slide-kind").textContent = "Título y texto";
  clone.open = true;
  clone.hidden = false;
  form.insertBefore(clone, form.querySelector(".editor-note"));
  slideEditors = [...form.querySelectorAll(".slide-editor")];
  currentSlide = slideEditors.length - 1;
  refreshCarousel(currentSlide);
  exportStatus.textContent = "";
}

function removeSlide(editor) {
  readSlides();
  if (slideEditors.length <= 2) {
    exportStatus.textContent = "El carrusel debe tener al menos 2 láminas.";
    return;
  }
  const removedIndex = slideEditors.indexOf(editor);
  editor.remove();
  slideEditors = [...form.querySelectorAll(".slide-editor")];
  if (removedIndex < currentSlide) currentSlide -= 1;
  else if (removedIndex === currentSlide) currentSlide = Math.min(removedIndex, slideEditors.length - 1);
  refreshCarousel(currentSlide);
  exportStatus.textContent = "";
}

function updateSlideFromEvent(event) {
  const editor = event.target.closest(".slide-editor");
  if (!editor) return;
  exportStatus.textContent = "";
  refreshCarousel(Number(editor.dataset.slideIndex));
}

slideEditors = [...form.querySelectorAll(".slide-editor")];
form.addEventListener("input", updateSlideFromEvent);
form.addEventListener("change", (event) => {
  updateSlideFromEvent(event);
});
form.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".delete-slide");
  if (removeButton) removeSlide(removeButton.closest(".slide-editor"));
});
addSlideButton.addEventListener("click", addSlide);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  refreshCarousel();
});
moveTarget.addEventListener("change", () => syncMoveControls(moveTarget.value));
verticalPosition.addEventListener("input", () => setSelectedPosition("y", verticalPosition.value));
horizontalPosition.addEventListener("input", () => setSelectedPosition("x", horizontalPosition.value));
previousButton.addEventListener("click", () => moveSlide(-1));
nextButton.addEventListener("click", () => moveSlide(1));
downloadButton.addEventListener("click", exportCarousel);
content.addEventListener("pointerdown", startVerticalDrag);
content.addEventListener("pointermove", moveVertically);
content.addEventListener("pointerup", finishVerticalDrag);
content.addEventListener("pointercancel", finishVerticalDrag);
content.addEventListener("keydown", nudgeMovableElement);

refreshCarousel(0);
