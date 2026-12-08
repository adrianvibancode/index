document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");
      navLinks.classList.remove("is-open");
    });
  });
}

const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
  const themeIcon = themeToggle.querySelector(".theme-toggle-icon");
  const themeLabel = themeToggle.querySelector(".theme-toggle-label");

  themeToggle.addEventListener("click", () => {
    const isLight = document.documentElement.dataset.theme !== "light";
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", `Cambiar a tema ${isLight ? "oscuro" : "claro"}`);
    if (themeIcon) themeIcon.textContent = isLight ? "☾" : "☼";
    if (themeLabel) themeLabel.textContent = isLight ? "Oscuro" : "Claro";

    if (menuButton && navLinks) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");
      navLinks.classList.remove("is-open");
    }
  });
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const projectSearch = document.querySelector("#project-search-input");
const projectCards = Array.from(document.querySelectorAll(".project-card[data-tags]"));
const filterButtons = Array.from(document.querySelectorAll(".filter-chip"));
const searchStatus = document.querySelector("#project-search-status");
const searchEmpty = document.querySelector("#project-search-empty");
const searchClear = document.querySelector("#project-search-clear");
let selectedProjectFilter = "all";

const normalizeText = (value) => value
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLocaleLowerCase("es");

function filterProjects() {
  const searchTerms = normalizeText(projectSearch.value).trim().split(/\s+/).filter(Boolean);
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const tags = normalizeText(card.dataset.tags).split(/\s+/);
    const searchableText = normalizeText(`${card.dataset.tags} ${card.textContent}`);
    const matchesFilter = selectedProjectFilter === "all" || tags.includes(selectedProjectFilter);
    const matchesSearch = searchTerms.every((term) => searchableText.includes(term));
    const isVisible = matchesFilter && matchesSearch;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  searchStatus.textContent = `${visibleCount} ${visibleCount === 1 ? "proyecto visible" : "proyectos visibles"}`;
  searchEmpty.hidden = visibleCount > 0;
  searchClear.classList.toggle("is-visible", projectSearch.value.length > 0);
}

if (projectSearch && projectCards.length && searchStatus && searchEmpty && searchClear) {
  projectSearch.addEventListener("input", filterProjects);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedProjectFilter = button.dataset.filter;
      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });
      filterProjects();
    });
  });

  searchClear.addEventListener("click", () => {
    projectSearch.value = "";
    filterProjects();
    projectSearch.focus();
  });

  filterProjects();
}

const downloadCvButton = document.querySelector("#download-cv");

function createResumePdf() {
  const operations = [];
  const colors = {
    ink: "0.043 0.075 0.169",
    paper: "0.973 0.976 0.98",
    lime: "0.322 0.718 0.533",
    muted: "0.38 0.43 0.51",
    line: "0.83 0.86 0.9",
    panel: "0.95 0.96 0.97",
    accent: "0.11 0.467 0.765"
  };
  const fallbackCharacters = {
    "—": "-", "–": "-", "·": "|", "↗": ">", "’": "'", "“": "\"", "”": "\""
  };
  const toWinAnsi = (value) => Array.from(value, (character) => {
    const code = character.codePointAt(0);
    if (code <= 255) return String.fromCharCode(code);
    return fallbackCharacters[character] || "?";
  }).join("");
  const escapePdf = (value) => toWinAnsi(value).replace(/[\\()]/g, "\\$&");
  const drawText = (x, y, size, value, bold, color) => {
    operations.push(`BT /${bold ? "F2" : "F1"} ${size} Tf ${colors[color]} rg 1 0 0 1 ${x} ${y} Tm (${escapePdf(value)}) Tj ET`);
  };
  const drawRule = (x, y, width, color) => {
    operations.push(`${colors[color]} RG 0.65 w ${x} ${y} m ${x + width} ${y} l S`);
  };
  const wrapText = (value, limit) => {
    const words = value.split(/\s+/);
    const lines = [];
    let line = "";
    words.forEach((word) => {
      if (line && `${line} ${word}`.length > limit) {
        lines.push(line);
        line = word;
      } else {
        line = line ? `${line} ${word}` : word;
      }
    });
    if (line) lines.push(line);
    return lines;
  };
  const drawSectionTitle = (x, y, title, width) => {
    drawText(x, y, 9, title.toLocaleUpperCase("es"), true, "accent");
    drawRule(x, y - 5, width, "line");
  };

  operations.push(`${colors.ink} rg 0 720 595 122 re f`);
  operations.push(`${colors.lime} rg 0 716 595 4 re f`);
  operations.push(`${colors.panel} rg 386 42 169 644 re f`);
  drawText(40, 817, 8, "CURRÍCULUM  /  TAMPICO, TAMAULIPAS", true, "lime");
  drawText(40, 787, 25, "Adrián Vibanco Rosales", true, "paper");
  drawText(40, 766, 10, "Ciencias Computacionales  |  Desarrollo de software  |  UX/UI", false, "paper");
  drawText(40, 744, 8, "adrianvibanco@outlook.com  |  linkedin.com/in/adrianvibanco  |  github.com/adrianvibancode", false, "paper");

  drawSectionTitle(40, 694, "Perfil", 315);
  [
    "Profesional de ciencias computacionales con intereses en desarrollo de software,",
    "experiencia de usuario, datos y sistemas sociales. Experiencia en proyectos",
    "tecnológicos, soporte de TI y enseñanza de programación."
  ].forEach((line, index) => drawText(40, 678 - index * 12, 8, line, false, "muted"));

  drawSectionTitle(40, 630, "Experiencia", 315);
  const experience = [
    ["UAT - ACM Student Chapter", "Impartí cursos de fundamentos de programación, POO y estructuras de datos."],
    ["GSP Pemex URE-ULA", "Participé en un sistema de cálculo de vacaciones, cálculo de gradiente y análisis de red."],
    ["Facultad de Comercio y Administración Tampico", "Participé en tres sistemas: biométrico; Validación y Registro, con CTIRecep API en PHP y CTIRECEPDB en T-SQL; y administración/edición de usuarios, grupos, horarios y alumnos del Centro de Cómputo. También trabajé con bases de datos, UX/UI y soporte de TI."]
  ];
  let leftY = 611;
  experience.forEach(([title, detail]) => {
    drawText(40, leftY, 8.5, title, true, "ink");
    leftY -= 13;
    wrapText(detail, 68).forEach((line) => {
      drawText(40, leftY, 7.5, line, false, "muted");
      leftY -= 10;
    });
    leftY -= 6;
  });

  drawSectionTitle(40, leftY - 2, "Proyectos", 315);
  leftY -= 21;
  const projects = [
    ["GROW", "Información de interés, análisis de redes y marketing."],
    ["NORVER Consultores", "Consultoría, capacitación y estrategia en TI."],
    ["Soluciones Integrales", "Implementación, mantenimiento y soporte técnico."],
    ["Sistemas FCAT CTI", "Tres sistemas: biométrico, Validación y Registro con CTIRecep API en PHP y CTIRECEPDB en T-SQL, y gestión de usuarios del Centro de Cómputo."],
    ["Vibancode", "Proyecto de contenido en YouTube y Facebook."],
    ["IXA & Ácatl", "Videojuego web de aventura narrativa e histórica."],
    ["Holographic Perception", "Implementación de teoría de grafos en Python."],
    ["PowerShell Utilities", "Scripts para mantenimiento y gestión de TI."],
    ["Apuntes de Inteligencia Artificial", "Notas y ejercicios en notebooks de Python."],
    ["Apuntes propedéuticos", "Digitalización y composición tipográfica en LaTeX."]
  ];
  projects.forEach(([title, detail]) => {
    drawText(40, leftY, 7.8, title, true, "ink");
    drawText(40, leftY - 10, 7.1, detail, false, "muted");
    leftY -= 25;
  });

  drawSectionTitle(402, 664, "Formación", 137);
  drawText(402, 646, 8.2, "Universidad Autónoma", true, "ink");
  drawText(402, 634, 8.2, "de Tamaulipas", true, "ink");
  drawText(402, 620, 7.5, "Ciencias Computacionales", false, "muted");
  drawText(402, 608, 7.5, "Tampico, Tamaulipas", false, "muted");

  drawSectionTitle(402, 579, "Áreas", 137);
  [
    "Desarrollo de software", "UX/UI", "Bases de datos", "Análisis de datos",
    "Soporte de TI", "Enseñanza", "Python | PowerShell"
  ].forEach((item, index) => drawText(402, 561 - index * 14, 7.5, item, false, "ink"));

  drawSectionTitle(402, 447, "Perfiles", 137);
  [
    "LinkedIn: adrianvibanco",
    "GitHub: adrianvibancode",
    "YouTube: adrianvibancode",
    "YouTube: adrianvibanco",
    "X: @adrianvibanco",
    "Twitch: adrianvibancode"
  ].forEach((item, index) => drawText(402, 429 - index * 14, 7, item, false, "ink"));

  drawSectionTitle(402, 321, "Aprendizaje", 137);
  [
    "Inteligencia artificial",
    "Enseñanza de programación",
    "POO y estructuras de datos"
  ].forEach((item, index) => drawText(402, 303 - index * 14, 7.2, item, false, "ink"));

  drawRule(40, 42, 515, "line");
  drawText(40, 28, 6.5, "Currículum actualizado | Diciembre 2026", false, "muted");

  const stream = operations.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  const bytes = Uint8Array.from(pdf, (character) => character.charCodeAt(0));
  return new Blob([bytes], { type: "application/pdf" });
}

if (downloadCvButton) {
  downloadCvButton.addEventListener("click", () => {
    const pdfUrl = URL.createObjectURL(createResumePdf());
    const downloadLink = document.createElement("a");
    downloadLink.href = pdfUrl;
    downloadLink.download = "Adrian-Vibanco-CV.pdf";
    downloadLink.click();
    window.setTimeout(() => URL.revokeObjectURL(pdfUrl), 1000);
  });
}
