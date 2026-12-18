const palettes = {
  dark: {
    background: "#0a1333",
    backgroundEnd: "#2b4384",
    text: "#e6e9fa",
    muted: "#b6c4eb",
    highlight: "#4b839a",
    rule: "rgba(207, 220, 255, .18)",
    logo: "./assets/faro-logo-light.png",
  },
  light: {
    background: "#286e87",
    backgroundEnd: "#4b96a8",
    text: "#f3fbff",
    muted: "#d7edf2",
    highlight: "#75bfd0",
    rule: "rgba(225, 247, 250, .24)",
    logo: "./assets/faro-logo-dark.png",
  },
};

const iconPaths = {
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
const measureContext = document.createElement("canvas").getContext("2d");
let slideEditors = [...document.querySelectorAll(".slide-editor")];
const additionalIcons = [
  ["lock", "Candado"], ["target", "Objetivo"], ["chart", "Gráfico"],
  ["network", "Red"], ["sparkle", "Destello"], ["document", "Documento"],
  ["key", "Llave"], ["globe", "Globo"], ["heart", "Corazón"],
];

let slides = [];
let currentSlide = 0;
let firstPalette = "dark";
let currentPalette = palettes.dark;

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

function highlightedTitle(title, phrase) {
  const safeTitle = keepArticlesTogether(title);
  const safePhrase = keepArticlesTogether(phrase);
  const start = safePhrase
    ? safeTitle.toLocaleLowerCase().indexOf(safePhrase.toLocaleLowerCase())
    : -1;
  if (start < 0) return escapeHTML(safeTitle);

  const end = start + safePhrase.length;
  return `${escapeHTML(safeTitle.slice(0, start))}<em>${escapeHTML(safeTitle.slice(start, end))}</em>${escapeHTML(safeTitle.slice(end))}`;
}

function textMarkup(text) {
  return escapeHTML(keepArticlesTogether(text)).replace(/\n/g, "<br>");
}

function iconMarkup(name, className = "post-icon") {
  const paths = iconPaths[name];
  if (!paths) return "";
  return `<span class="${className}" aria-hidden="true"><svg viewBox="0 0 24 24">${paths}</svg></span>`;
}

function getPalette(index) {
  const isDark = index % 2 === 0 ? firstPalette === "dark" : firstPalette === "light";
  return isDark ? palettes.dark : palettes.light;
}

function updateSuggestions(editor, slide) {
  const suggestion = editor.querySelector(".slide-suggestion");
  const titleLength = slide.title.trim().length;
  const bodyLength = slide.body.trim().length;
  const notes = [];
  const listLength = slide.body.split("\n").filter((item) => item.trim()).length;

  if (titleLength > 62) notes.push("El título es largo; intenta dejar una sola idea para facilitar la lectura.");
  if (bodyLength > 180) notes.push("El texto es extenso; podrías resumirlo o dividirlo en otra lámina.");
  if (slide.layout === "list" && listLength > 5) notes.push("Un listado de cinco puntos o menos suele ser más fácil de leer.");
  if (!titleLength) notes.push("Agrega un título breve para completar esta lámina.");
  suggestion.textContent = notes.join(" ");
}

function readSlides() {
  slideEditors = [...form.querySelectorAll(".slide-editor")];
  slides = slideEditors.map((editor) => {
    const read = (field) => editor.querySelector(`[data-field="${field}"]`).value.trim();
    const slide = {
      layout: read("layout"),
      title: read("title").replace(/[ \t]+/g, " "),
      highlight: read("highlight"),
      body: read("body"),
      icon: read("icon"),
      weight: read("weight"),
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

function applyPalette(slide) {
  currentPalette = getPalette(currentSlide);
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
  form.querySelectorAll('input[name="palette"]').forEach((input) => {
    input.checked = (currentPalette === palettes.dark ? "dark" : "light") === input.value;
  });
  syncSlideEditorControls();
  content.innerHTML = createSlideSvg(slide, currentSlide, currentPalette);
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
    additionalIcons.forEach(([value, label]) => {
      if ([...iconSelect.options].some((option) => option.value === value)) return;
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      iconSelect.append(option);
    });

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

function svgIcon(name, x, y, size, color) {
  const paths = iconPaths[name];
  if (!paths) return "";
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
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

function createSlideSvg(slide, index, palette) {
  const layout = slide.layout;
  const title = keepArticlesTogether(slide.title);
  const headingSize = layout === "list" ? 77 : 83;
  const headingLineHeight = layout === "list" ? 91 : 96;
  measureContext.font = `${slide.weight} ${headingSize}px Barlow, sans-serif`;
  const titleLines = wrapText(measureContext, title, 900);
  let titleY = layout === "cover" ? 405 : layout === "final" ? 510 : layout === "list" ? 390 : 435;
  let header = "";

  if (layout === "text" || layout === "final") {
    const label = layout === "final" ? "PARA LLEVAR CONTIGO" : "IDEA CLAVE";
    const labelY = layout === "final" ? 435 : 360;
    header = `<text x="88" y="${labelY}" fill="${palette.muted}" font-family="Montserrat, sans-serif" font-size="24" font-weight="600" letter-spacing="3">${label}</text>`;
  }

  if (slide.icon !== "none" && layout !== "list") {
    header += svgIcon(slide.icon, 910, titleY - 69, 58, palette.highlight);
  }

  const titleMarkup = svgText(
    titleLines,
    88,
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
  const ruleY = titleY + titleLines.length * headingLineHeight + 20;
  const rule = `<line x1="88" y1="${ruleY}" x2="200" y2="${ruleY}" stroke="${palette.muted}" stroke-opacity=".65" stroke-width="2"/>`;
  let contentMarkup = "";

  if (layout === "list") {
    const items = slide.body.split("\n").map((item) => keepArticlesTogether(item.trim())).filter(Boolean);
    const itemSize = items.length > 5 ? 31 : 37;
    const itemLineHeight = items.length > 5 ? 39 : 48;
    measureContext.font = `${slide.weight} ${itemSize}px Barlow, sans-serif`;
    let y = ruleY + 68;
    contentMarkup = items.map((item, itemIndex) => {
      const itemLines = wrapText(measureContext, item, 810);
      const marker = slide.icon === "none"
        ? `<text x="88" y="${y}" fill="${palette.muted}" font-family="Montserrat, sans-serif" font-size="24">${String(itemIndex + 1).padStart(2, "0")}</text>`
        : svgIcon(slide.icon, 88, y - 33, 39, palette.highlight);
      const text = svgText(itemLines, 155, y, itemLineHeight, itemSize, slide.weight, palette.muted, "Barlow, sans-serif");
      const divider = `<line x1="88" y1="${y + itemLines.length * itemLineHeight + 7}" x2="992" y2="${y + itemLines.length * itemLineHeight + 7}" stroke="${palette.rule}" stroke-width="2"/>`;
      y += itemLines.length * itemLineHeight + 29;
      return `${marker}${text}${divider}`;
    }).join("");
    if (!items.length) contentMarkup = `<text x="88" y="${y}" fill="${palette.muted}" font-family="Barlow, sans-serif" font-size="36">Agrega elementos, uno por línea.</text>`;
  } else if (slide.body) {
    const bodySize = 39;
    const bodyLineHeight = 55;
    measureContext.font = `300 ${bodySize}px Barlow, sans-serif`;
    const bodyLines = wrapText(measureContext, keepArticlesTogether(slide.body), 900);
    contentMarkup = svgText(bodyLines, 88, ruleY + 70, bodyLineHeight, bodySize, 300, palette.muted, "Barlow, sans-serif");
  }

  return `
    <svg class="post-artwork" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" role="img" aria-label="${escapeHTML(slide.title)}">
      <defs>
        <linearGradient id="background" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${palette.background}"/>
          <stop offset="42%" stop-color="${palette.background}"/>
          <stop offset="100%" stop-color="${palette.backgroundEnd}"/>
        </linearGradient>
        <radialGradient id="orb" cx="70%" cy="35%" r="65%">
          <stop offset="0%" stop-color="${palette.highlight}" stop-opacity=".22"/>
          <stop offset="55%" stop-color="${palette.highlight}" stop-opacity=".09"/>
          <stop offset="100%" stop-color="${palette.highlight}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="rings">
          <stop offset="54%" stop-color="${palette.highlight}" stop-opacity="0"/>
          <stop offset="59%" stop-color="${palette.highlight}" stop-opacity=".24"/>
          <stop offset="66%" stop-color="${palette.highlight}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1080" height="1350" fill="url(#background)"/>
      <circle cx="920" cy="730" r="360" fill="url(#orb)"/>
      <circle cx="1080" cy="1110" r="325" fill="url(#rings)"/>
      <circle cx="1080" cy="1110" r="245" fill="none" stroke="${palette.highlight}" stroke-opacity=".12" stroke-width="2"/>
      ${header}${titleMarkup}${rule}${contentMarkup}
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

function drawTitleLine(context, line, title, phrase, x, y, fontSize, weight, palette) {
  const phraseStart = phrase ? title.toLocaleLowerCase().indexOf(phrase.toLocaleLowerCase()) : -1;
  const phraseEnd = phraseStart < 0 ? -1 : phraseStart + phrase.length;
  const lineEnd = line.start + line.text.length;
  const overlapStart = Math.max(line.start, phraseStart);
  const overlapEnd = Math.min(lineEnd, phraseEnd);

  context.font = `${weight} ${fontSize}px Barlow, sans-serif`;
  context.fillStyle = palette.text;
  if (overlapStart >= overlapEnd) {
    context.fillText(line.text, x, y);
    return;
  }

  const before = line.text.slice(0, overlapStart - line.start);
  const highlighted = line.text.slice(overlapStart - line.start, overlapEnd - line.start);
  const after = line.text.slice(overlapEnd - line.start);
  context.fillText(before, x, y);
  let nextX = x + context.measureText(before).width;
  context.font = `italic ${weight} ${fontSize}px Barlow, sans-serif`;
  context.fillStyle = palette.highlight;
  context.fillText(highlighted, nextX, y);
  nextX += context.measureText(highlighted).width;
  context.font = `${weight} ${fontSize}px Barlow, sans-serif`;
  context.fillStyle = palette.text;
  context.fillText(after, nextX, y);
}

function loadIconImage(icon, palette) {
  if (!iconPaths[icon]) return Promise.resolve(null);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${palette.highlight}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${iconPaths[icon]}</svg>`;
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  return image.decode().then(() => image);
}

async function downloadCurrentSlide() {
  const slide = slides[currentSlide];
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  const background = context.createLinearGradient(0, 0, 0, height);
  background.addColorStop(0, currentPalette.background);
  background.addColorStop(0.42, currentPalette.background);
  background.addColorStop(1, currentPalette.backgroundEnd);
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);

  context.save();
  context.globalAlpha = 0.13;
  context.strokeStyle = currentPalette.rule;
  context.lineWidth = 2;
  for (let radius = 150; radius <= 270; radius += 44) {
    context.beginPath();
    context.arc(1050, 1120, radius, 0, Math.PI * 2);
    context.stroke();
  }
  context.restore();

  try {
    await logo.decode();
    const iconImage = await loadIconImage(slide.icon);
    context.drawImage(logo, 88, 137, 244, 157);

    let y = slide.layout === "cover" ? 390 : slide.layout === "final" ? 450 : 365;
    const weight = slide.weight;
    const fontSize = slide.layout === "list" ? 78 : 78;
    context.fillStyle = currentPalette.muted;
    context.font = "600 24px Montserrat, sans-serif";

    if (slide.layout === "text") {
      context.fillText("IDEA CLAVE", 88, y);
      y += 70;
    } else if (slide.layout === "final") {
      context.fillText("PARA LLEVAR CONTIGO", 88, y);
      y += 72;
    }

    if (iconImage && slide.layout !== "list") {
      const cover = slide.layout === "cover";
      context.drawImage(iconImage, 88, y - (cover ? 55 : 55), 62, 62);
      y += cover ? 85 : 88;
    }

    context.font = `${weight} ${fontSize}px Barlow, sans-serif`;
    const title = keepArticlesTogether(slide.title);
    const titleLines = wrapText(context, title, 900);
    titleLines.forEach((line, index) => {
      drawTitleLine(context, line, title, keepArticlesTogether(slide.highlight), 88, y + index * 92, fontSize, weight);
    });
    y += titleLines.length * 92 + 12;

    context.strokeStyle = currentPalette.muted;
    context.globalAlpha = 0.65;
    context.beginPath();
    context.moveTo(88, y);
    context.lineTo(200, y);
    context.stroke();
    context.globalAlpha = 1;
    y += 55;

    if (slide.layout === "list") {
      const items = slide.body.split("\n").map((item) => keepArticlesTogether(item.trim())).filter(Boolean);
      context.font = "400 38px Barlow, sans-serif";
      items.forEach((item, index) => {
        if (iconImage) {
          context.drawImage(iconImage, 88, y - 37, 48, 48);
        } else {
          context.fillStyle = currentPalette.muted;
          context.font = "400 22px Montserrat, sans-serif";
          context.fillText(String(index + 1).padStart(2, "0"), 88, y);
          context.font = "400 38px Barlow, sans-serif";
        }
        context.fillStyle = currentPalette.muted;
        const lines = wrapText(context, item, 810);
        lines.forEach((line, lineIndex) => context.fillText(line.text, 155, y + lineIndex * 48));
        y += Math.max(1, lines.length) * 48 + 22;
        context.strokeStyle = currentPalette.rule;
        context.beginPath();
        context.moveTo(88, y - 5);
        context.lineTo(992, y - 5);
        context.stroke();
      });
    } else if (slide.body) {
      context.fillStyle = currentPalette.muted;
      context.font = "300 40px Barlow, sans-serif";
      const bodyLines = wrapText(context, keepArticlesTogether(slide.body), 900);
      bodyLines.slice(0, 6).forEach((line, index) => {
        context.fillText(line.text, 88, y + index * 56);
      });
    }
  } catch {
    window.alert("No se pudo cargar el logotipo o el ícono. Inténtalo de nuevo.");
    return;
  }

  context.fillStyle = currentPalette.muted;
  context.font = "400 26px Montserrat, sans-serif";
  context.textAlign = "left";
  context.fillText("www.faroconfianzadigital.com", 88, 1252);
  context.textAlign = "right";
  context.font = "400 26px Montserrat, sans-serif";
  context.fillText(
    currentSlide === 0 ? "DESLIZA →" : `${String(currentSlide + 1).padStart(2, "0")} / 05`,
    994,
    1252,
  );
  context.textAlign = "left";

  canvas.toBlob((blob) => {
    if (!blob) {
      window.alert("No se pudo crear la imagen. Inténtalo de nuevo.");
      return;
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `faro-lamina-${String(currentSlide + 1).padStart(2, "0")}.png`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }, "image/png");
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
  const palette = getPalette(index);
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
  const initialValues = {
    layout: "text",
    title: "Nueva idea",
    highlight: "",
    body: "Escribe aquí el contenido de esta lámina.",
    icon: "none",
    weight: "400",
  };
  Object.entries(initialValues).forEach(([field, value]) => {
    clone.querySelector(`[data-field="${field}"]`).value = value;
  });
  clone.querySelector(".slide-kind").textContent = "Título y texto";
  clone.open = true;
  clone.hidden = false;
  form.insertBefore(clone, form.querySelector(".palette-field"));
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
  if (event.target.name === "palette") {
    const selected = event.target.value;
    firstPalette = currentSlide % 2 === 0
      ? selected
      : selected === "dark" ? "light" : "dark";
    renderSlide();
    return;
  }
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
previousButton.addEventListener("click", () => moveSlide(-1));
nextButton.addEventListener("click", () => moveSlide(1));
downloadButton.addEventListener("click", exportCarousel);

refreshCarousel(0);
