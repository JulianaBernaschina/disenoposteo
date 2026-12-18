const palettes = {
  dark: {
    background: "#0a1333",
    backgroundEnd: "#2b4384",
    text: "#e6e9fa",
    muted: "#b6c4eb",
    highlight: "#a4e6ed",
    rule: "rgba(207, 220, 255, .18)",
    logo: "./assets/faro-logo-light.png",
  },
  light: {
    background: "#f6f8fd",
    backgroundEnd: "#e1eafa",
    text: "#172958",
    muted: "#46577e",
    highlight: "#1687a3",
    rule: "rgba(23, 41, 88, .18)",
    logo: "./assets/faro-logo-dark.png",
  },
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

function highlightedTitle(title, phrase) {
  const start = phrase ? title.toLocaleLowerCase().indexOf(phrase.toLocaleLowerCase()) : -1;
  if (start < 0) return escapeHTML(title);

  const end = start + phrase.length;
  return `${escapeHTML(title.slice(0, start))}<em>${escapeHTML(title.slice(start, end))}</em>${escapeHTML(title.slice(end))}`;
}

function getPalette(index) {
  const isDark = index % 2 === 0 ? firstPalette === "dark" : firstPalette === "light";
  return isDark ? palettes.dark : palettes.light;
}

function applyPalette() {
  currentPalette = getPalette(currentSlide);
  card.style.setProperty("--card-bg", currentPalette.background);
  card.style.setProperty("--card-bg-end", currentPalette.backgroundEnd);
  card.style.setProperty("--card-text", currentPalette.text);
  card.style.setProperty("--card-muted", currentPalette.muted);
  card.style.setProperty("--card-highlight", currentPalette.highlight);
  card.style.setProperty("--card-rule", currentPalette.rule);
  logo.src = currentPalette.logo;
}

function makeSlides() {
  const formData = new FormData(form);
  const topic = String(formData.get("topic")).trim().replace(/\s+/g, " ");
  const highlight = String(formData.get("highlight")).trim();
  const summary = String(formData.get("summary")).trim();
  const points = String(formData.get("points"))
    .split("\n")
    .map((point) => point.trim().replace(/\s+/g, " "))
    .filter(Boolean);
  const cta = String(formData.get("cta")).trim();

  if (!topic) {
    form.elements.topic.focus();
    return;
  }

  slides = [
    { type: "cover", title: topic, highlight, summary },
    ...points.map((point, index) => ({
      type: "point",
      title: point,
      highlight,
      number: String(index + 1).padStart(2, "0"),
    })),
    {
      type: "closing",
      title: "En resumen",
      highlight,
      summary: cta || "IA responsable hoy, confianza para el futuro.",
    },
  ];

  firstPalette = String(formData.get("palette")) === "light" ? "light" : "dark";
  currentSlide = 0;
  renderSlide();
}

function renderSlide() {
  const slide = slides[currentSlide];
  if (!slide) return;
  applyPalette();

  if (slide.type === "cover") {
    content.innerHTML = `
      <span class="post-kicker">FARO · CONFIANZA DIGITAL</span>
      <h3 class="post-title">${highlightedTitle(slide.title, slide.highlight)}</h3>
      <hr class="post-rule" />
      <p class="post-summary">${escapeHTML(slide.summary)}</p>`;
  } else if (slide.type === "point") {
    content.innerHTML = `
      <span class="post-point-number">PUNTO CLAVE · ${slide.number}</span>
      <h3 class="post-point-title">${highlightedTitle(slide.title, slide.highlight)}</h3>
      <hr class="post-rule" />`;
  } else {
    content.innerHTML = `
      <span class="post-kicker">PARA LLEVAR CONTIGO</span>
      <h3 class="post-title">${highlightedTitle(slide.title, slide.highlight)}</h3>
      <hr class="post-rule" />
      <p class="post-summary">${escapeHTML(slide.summary)}</p>`;
  }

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

function moveSlide(direction) {
  currentSlide = (currentSlide + direction + slides.length) % slides.length;
  renderSlide();
}

function wrapText(context, text, maxWidth) {
  const lines = [];
  let line = "";
  let start = 0;
  for (const match of text.matchAll(/\S+/g)) {
    const word = match[0];
    const candidate = line ? `${line} ${word}` : word;
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push({ text: line, start });
      line = word;
      start = match.index;
    } else {
      if (!line) start = match.index;
      line = candidate;
    }
  }
  if (line) lines.push({ text: line, start });
  return lines;
}

function drawTitleLine(context, line, title, phrase, x, y, fontSize) {
  const phraseStart = phrase ? title.toLocaleLowerCase().indexOf(phrase.toLocaleLowerCase()) : -1;
  const phraseEnd = phraseStart < 0 ? -1 : phraseStart + phrase.length;
  const lineEnd = line.start + line.text.length;
  const overlapStart = Math.max(line.start, phraseStart);
  const overlapEnd = Math.min(lineEnd, phraseEnd);

  context.font = `700 ${fontSize}px Montserrat, sans-serif`;
  context.fillStyle = currentPalette.text;
  if (overlapStart >= overlapEnd) {
    context.fillText(line.text, x, y);
    return;
  }

  const before = line.text.slice(0, overlapStart - line.start);
  const highlighted = line.text.slice(overlapStart - line.start, overlapEnd - line.start);
  const after = line.text.slice(overlapEnd - line.start);
  context.fillText(before, x, y);
  let nextX = x + context.measureText(before).width;
  context.font = `italic 700 ${fontSize}px Montserrat, sans-serif`;
  context.fillStyle = currentPalette.highlight;
  context.fillText(highlighted, nextX, y);
  nextX += context.measureText(highlighted).width;
  context.font = `700 ${fontSize}px Montserrat, sans-serif`;
  context.fillStyle = currentPalette.text;
  context.fillText(after, nextX, y);
}

function downloadCurrentSlide() {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  const slide = slides[currentSlide];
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

  if (logo.complete && logo.naturalWidth) {
    context.drawImage(logo, 88, 137, 244, 157);
  }

  const title = slide.title;
  const isPoint = slide.type === "point";
  let y = isPoint ? 430 : slide.type === "cover" ? 390 : 450;
  const fontSize = isPoint ? 78 : 82;
  const titleFont = `700 ${fontSize}px Montserrat, sans-serif`;
  context.fillStyle = currentPalette.muted;
  context.font = "700 25px Lato, sans-serif";

  const kicker = isPoint
    ? `PUNTO CLAVE · ${slide.number}`
    : slide.type === "cover"
      ? "FARO · CONFIANZA DIGITAL"
      : "PARA LLEVAR CONTIGO";
  context.fillText(kicker, 88, y);
  y += isPoint ? 72 : 82;

  context.font = titleFont;
  const titleLines = wrapText(context, title, 900);
  titleLines.forEach((line, index) => {
    drawTitleLine(context, line, title, slide.highlight, 88, y + index * 98, fontSize);
  });
  y += titleLines.length * 98 + 10;

  if (slide.type !== "point" && slide.summary) {
    context.strokeStyle = currentPalette.muted;
    context.globalAlpha = 0.65;
    context.beginPath();
    context.moveTo(88, y + 12);
    context.lineTo(200, y + 12);
    context.stroke();
    context.globalAlpha = 1;
    y += 72;
    context.fillStyle = currentPalette.muted;
    context.font = "300 37px Lato, sans-serif";
    const summaryLines = wrapText(context, slide.summary, 900);
    summaryLines.slice(0, 5).forEach((line, index) => {
      context.fillText(line.text, 88, y + index * 56);
    });
  }

  context.fillStyle = currentPalette.muted;
  context.font = "300 25px Lato, sans-serif";
  context.textAlign = "left";
  context.fillText("www.faroconfianzadigital.com", 88, 1252);
  context.textAlign = "right";
  context.font = "300 24px Lato, sans-serif";
  context.fillText(
    currentSlide === 0 ? "DESLIZA →" : `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`,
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

form.addEventListener("submit", (event) => {
  event.preventDefault();
  makeSlides();
});
previousButton.addEventListener("click", () => moveSlide(-1));
nextButton.addEventListener("click", () => moveSlide(1));
downloadButton.addEventListener("click", downloadCurrentSlide);
form.addEventListener("change", (event) => {
  if (event.target.name === "palette") makeSlides();
});

makeSlides();
