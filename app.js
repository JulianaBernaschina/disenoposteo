const palettes = {
  sage: { background: "#f4f1e5", accent: "#465945", secondary: "#9baa89" },
  terracotta: { background: "#f6eee3", accent: "#774a3a", secondary: "#d5926f" },
  ocean: { background: "#edf2ef", accent: "#315a60", secondary: "#81a9a4" },
};

const form = document.querySelector("#post-form");
const card = document.querySelector("#post-card");
const content = document.querySelector("#post-content");
const counter = document.querySelector("#post-counter");
const dots = document.querySelector("#slide-dots");
const previousButton = document.querySelector(".previous");
const nextButton = document.querySelector(".next");
const downloadButton = document.querySelector("#download-button");

let slides = [];
let currentSlide = 0;
let currentPalette = palettes.sage;

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function makeSlides() {
  const formData = new FormData(form);
  const topic = String(formData.get("topic")).trim();
  const summary = String(formData.get("summary")).trim();
  const points = String(formData.get("points"))
    .split("\n")
    .map((point) => point.trim())
    .filter(Boolean);
  const cta = String(formData.get("cta")).trim();

  if (!topic) {
    form.elements.topic.focus();
    return;
  }

  const firstPoint = points[0] || "Empieza con un paso pequeño y sencillo";
  slides = [
    { type: "cover", title: topic, summary },
    ...points.map((point, index) => ({
      type: "point",
      title: point,
      number: String(index + 1).padStart(2, "0"),
    })),
    {
      type: "closing",
      title: "Hazlo a tu manera.",
      summary: cta || `Empieza hoy: ${firstPoint.toLowerCase()}.`,
    },
  ];

  const paletteName = String(formData.get("palette"));
  currentPalette = palettes[paletteName] || palettes.sage;
  card.style.setProperty("--card-bg", currentPalette.background);
  card.style.setProperty("--card-accent", currentPalette.accent);
  card.style.setProperty("--card-secondary", currentPalette.secondary);
  currentSlide = 0;
  renderSlide();
}

function renderSlide() {
  const slide = slides[currentSlide];
  if (!slide) return;

  if (slide.type === "cover") {
    content.innerHTML = `
      <span class="post-kicker">Una idea para ti</span>
      <h3 class="post-title">${escapeHTML(slide.title)}</h3>
      <p class="post-summary">${escapeHTML(slide.summary)}</p>
      <span class="post-decoration" aria-hidden="true">✳</span>`;
  } else if (slide.type === "point") {
    content.innerHTML = `
      <span class="post-kicker">Un pequeño paso</span>
      <span class="post-point-number">${slide.number}</span>
      <h3 class="post-point-title">${escapeHTML(slide.title)}</h3>
      <p class="post-point-copy">Los cambios que se quedan no tienen que ser enormes. Solo tienen que empezar.</p>`;
  } else {
    content.innerHTML = `
      <span class="post-kicker">Para llevar contigo</span>
      <h3 class="post-title">${escapeHTML(slide.title)}</h3>
      <p class="post-summary">${escapeHTML(slide.summary)}</p>
      <span class="post-decoration" aria-hidden="true">↗</span>`;
  }

  counter.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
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

function downloadCurrentSlide() {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  const slide = slides[currentSlide];

  context.fillStyle = currentPalette.background;
  context.fillRect(0, 0, width, height);
  context.save();
  context.globalAlpha = 0.18;
  context.strokeStyle = currentPalette.accent;
  context.lineWidth = 2;
  for (let radius = 150; radius <= 270; radius += 44) {
    context.beginPath();
    context.arc(1030, 1120, radius, 0, Math.PI * 2);
    context.stroke();
  }
  context.restore();

  context.fillStyle = currentPalette.accent;
  context.font = "700 30px 'DM Sans', sans-serif";
  context.fillText("✳  buenamente", 82, 102);
  context.textAlign = "right";
  context.globalAlpha = 0.65;
  context.font = "500 24px 'DM Sans', sans-serif";
  context.fillText(`${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`, 998, 102);
  context.globalAlpha = 1;
  context.textAlign = "left";

  const isPoint = slide.type === "point";
  const isCover = slide.type === "cover";
  const title = isCover ? slide.title : slide.title;
  let y = 390;

  context.fillStyle = currentPalette.secondary;
  context.font = "700 24px 'DM Sans', sans-serif";
  context.letterSpacing = "4px";
  context.fillText(isCover ? "UNA IDEA PARA TI" : isPoint ? "UN PEQUEÑO PASO" : "PARA LLEVAR CONTIGO", 82, y);
  y += 86;

  if (isPoint) {
    context.font = "600 150px 'Playfair Display', Georgia, serif";
    context.fillText(slide.number, 82, y + 42);
    y += 115;
  }

  context.fillStyle = currentPalette.accent;
  context.font = `600 ${isPoint ? 94 : 104}px 'Playfair Display', Georgia, serif`;
  context.letterSpacing = "-2px";
  const maxWidth = 890;
  const words = title.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (context.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  lines.forEach((text, index) => context.fillText(text, 82, y + index * (isPoint ? 112 : 120)));
  y += lines.length * (isPoint ? 112 : 120) + 35;

  const supportingText = isCover ? slide.summary : isPoint
    ? "Los cambios que se quedan no tienen que ser enormes. Solo tienen que empezar."
    : slide.summary;
  if (supportingText) {
    context.fillStyle = currentPalette.accent;
    context.globalAlpha = 0.82;
    context.font = "400 34px 'DM Sans', sans-serif";
    const wordsForSummary = supportingText.split(/\s+/);
    const summaryLines = [];
    let summaryLine = "";
    for (const word of wordsForSummary) {
      const candidate = summaryLine ? `${summaryLine} ${word}` : word;
      if (context.measureText(candidate).width > maxWidth && summaryLine) {
        summaryLines.push(summaryLine);
        summaryLine = word;
      } else {
        summaryLine = candidate;
      }
    }
    if (summaryLine) summaryLines.push(summaryLine);
    summaryLines.slice(0, 4).forEach((text, index) => context.fillText(text, 82, y + index * 49));
    context.globalAlpha = 1;
  }

  context.fillStyle = currentPalette.accent;
  context.globalAlpha = 0.65;
  context.font = "700 22px 'DM Sans', sans-serif";
  context.letterSpacing = "3px";
  context.fillText("IDEAS PARA VIVIR MEJOR", 82, 1272);
  context.textAlign = "right";
  context.font = "400 42px 'DM Sans', sans-serif";
  context.letterSpacing = "0px";
  context.fillText("↗", 998, 1273);
  context.globalAlpha = 1;
  context.textAlign = "left";

  canvas.toBlob((blob) => {
    if (!blob) {
      window.alert("No se pudo crear la imagen. Inténtalo de nuevo.");
      return;
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `posteo-lamina-${String(currentSlide + 1).padStart(2, "0")}.png`;
    link.click();
    URL.revokeObjectURL(link.href);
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
