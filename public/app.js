import { firebaseConfig } from "./firebase-config.js";

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const navLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-links");
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setMenuOpen(isOpen) {
  document.body.classList.toggle("nav-open", isOpen);
  navToggle?.setAttribute("aria-expanded", String(isOpen));
  navToggle?.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
}

navToggle?.addEventListener("click", () => {
  setMenuOpen(!document.body.classList.contains("nav-open"));
});

navMenu?.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (link) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
    closeChatbot();
  }
});

const navObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] }
);

sections.forEach((section) => navObserver.observe(section));

const themeClassByName = {
  audio: "project-image-audio",
  event: "project-image-event",
  commerce: "project-image-commerce",
  festival: "project-image-festival"
};

const projectPageSize = 6;
let allProjects = [];
let activeProjectFilter = "all";
let visibleProjectCount = projectPageSize;

function applyTheme(theme) {
  const resolvedTheme = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = resolvedTheme;
  const toggle = document.querySelector("[data-theme-toggle]");
  toggle?.setAttribute("aria-label", resolvedTheme === "light" ? "Activer le mode sombre" : "Activer le mode clair");
  toggle?.setAttribute("title", resolvedTheme === "light" ? "Mode sombre" : "Mode clair");
}

function setupThemeToggle() {
  const savedTheme = localStorage.getItem("portfolio-theme");
  applyTheme(savedTheme === "light" ? "light" : "dark");

  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("portfolio-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

function text(value, fallback = "") {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function renderProject(project) {
  const card = document.createElement("a");
  card.className = "project-card";
  card.href = `/projets/${project.id}`;
  card.setAttribute("aria-label", `Voir les details du projet ${text(project.title, "sans titre")}`);

  const image = document.createElement("div");
  const theme = themeClassByName[project.imageTheme] ?? "project-image-audio";
  image.className = `project-image ${theme}`;
  if (project.imageUrl) {
    const img = document.createElement("img");
    img.src = project.imageUrl;
    img.alt = "";
    img.loading = "lazy";
    image.append(img);
  } else {
    image.textContent = text(project.icon, "PROJECT");
  }

  const body = document.createElement("div");
  body.className = "project-body";

  const tag = document.createElement("span");
  tag.className = "project-tag";
  tag.textContent = text(project.tag, "Projet");

  const title = document.createElement("h3");
  title.textContent = text(project.title, "Projet sans titre");

  const meta = document.createElement("div");
  meta.className = "project-meta-line";
  meta.textContent = [
    project.client && `Client : ${project.client}`,
    project.yearLabel ?? project.year,
    project.type
  ]
    .filter(Boolean)
    .join(" · ");

  body.append(tag, title, meta);

  const linkHint = document.createElement("span");
  linkHint.className = "project-card-link";
  linkHint.textContent = "Voir le projet";
  body.append(linkHint);
  card.append(image, body);
  return card;
}

function fromFirestoreValue(value) {
  if (!value || typeof value !== "object") return undefined;
  if ("stringValue" in value) return value.stringValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return Number(value.doubleValue);
  if ("booleanValue" in value) return Boolean(value.booleanValue);
  if ("arrayValue" in value) {
    const values = Array.isArray(value.arrayValue?.values) ? value.arrayValue.values : [];
    return values.map(fromFirestoreValue).filter((item) => item !== undefined);
  }
  if ("mapValue" in value) {
    const fields = value.mapValue?.fields ?? {};
    return Object.fromEntries(
      Object.entries(fields)
        .map(([key, fieldValue]) => [key, fromFirestoreValue(fieldValue)])
        .filter(([, item]) => item !== undefined)
    );
  }
  return undefined;
}

function normalizeFirestoreDocument(document) {
  const fields = document.fields ?? {};
  const id = typeof document.name === "string" ? document.name.split("/").pop() : "";

  return Object.fromEntries([
    ["id", id],
    ...Object.entries(fields).map(([key, value]) => [key, fromFirestoreValue(value)])
  ]);
}

async function fetchFirestoreProjects() {
  const baseUrl = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/projects`;
  const url = new URL(baseUrl);
  url.searchParams.set("key", firebaseConfig.apiKey);
  url.searchParams.set("orderBy", "sortOrder");

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Firestore HTTP ${response.status}`);

  const data = await response.json();
  const documents = Array.isArray(data.documents) ? data.documents : [];
  return documents
    .map(normalizeFirestoreDocument)
    .filter((project) => project.published !== false);
}

async function fetchLocalProjects() {
  const response = await fetch("/api/projects");
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  return {
    source: data.source ?? "local",
    projects: Array.isArray(data.projects) ? data.projects : []
  };
}

function getFilteredProjects() {
  if (activeProjectFilter === "all") return allProjects;
  return allProjects.filter((project) => project.category === activeProjectFilter);
}

function updateProjectFilters() {
  document.querySelectorAll("[data-project-filter]").forEach((button) => {
    button.classList.toggle("is-active", button.getAttribute("data-project-filter") === activeProjectFilter);
  });
}

function renderProjectGrid() {
  const list = document.querySelector("[data-projects-list]");
  const loadMore = document.querySelector("[data-project-load-more]");
  if (!list) return;

  const filteredProjects = getFilteredProjects();
  const visibleProjects = filteredProjects.slice(0, visibleProjectCount);
  list.replaceChildren();

  if (!visibleProjects.length) {
    const empty = document.createElement("div");
    empty.className = "project-state";
    empty.textContent = "Aucun projet dans cette categorie pour le moment.";
    list.append(empty);
  } else {
    visibleProjects.forEach((project) => list.append(renderProject(project)));
  }

  if (loadMore) {
    loadMore.hidden = visibleProjectCount >= filteredProjects.length;
    loadMore.textContent = `Voir plus (${Math.max(filteredProjects.length - visibleProjectCount, 0)})`;
  }

  updateProjectFilters();
}

function setupProjectControls() {
  document.querySelectorAll("[data-project-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeProjectFilter = button.getAttribute("data-project-filter") ?? "all";
      visibleProjectCount = projectPageSize;
      renderProjectGrid();
    });
  });

  document.querySelector("[data-project-load-more]")?.addEventListener("click", () => {
    visibleProjectCount += projectPageSize;
    renderProjectGrid();
  });
}

function getProjectIdFromPath() {
  const match = window.location.pathname.match(/^\/projets\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : "";
}

function renderList(items, className) {
  const list = document.createElement("ul");
  list.className = className;
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.append(li);
  });
  return list;
}

function renderProjectDetail(projects) {
  const projectId = getProjectIdFromPath();
  if (!projectId) return false;

  const project = projects.find((item) => item.id === projectId);
  const main = document.querySelector("main");
  if (!main) return true;

  if (!project) {
    main.innerHTML = `
      <section class="project-detail-page">
        <a class="project-back-link" href="/#projets">Retour au portfolio</a>
        <h1>Projet introuvable</h1>
        <p>Ce projet n'est pas disponible ou n'est plus publie.</p>
      </section>
    `;
    return true;
  }

  document.title = `${text(project.title, "Projet")} - Abdoul Hamid COMPAORE`;
  main.replaceChildren();

  const section = document.createElement("section");
  section.className = "project-detail-page";

  const back = document.createElement("a");
  back.className = "project-back-link";
  back.href = "/#projets";
  back.textContent = "Retour au portfolio";

  const hero = document.createElement("div");
  hero.className = "project-detail-hero";

  const copy = document.createElement("div");
  copy.className = "project-detail-copy";

  const tag = document.createElement("span");
  tag.className = "project-tag";
  tag.textContent = text(project.tag, "Projet");

  const title = document.createElement("h1");
  title.textContent = text(project.title, "Projet sans titre");

  const description = document.createElement("p");
  description.textContent = text(project.description);

  const meta = document.createElement("div");
  meta.className = "project-detail-meta";
  [
    ["Client", project.client],
    ["Annee", project.yearLabel ?? project.year],
    ["Type", project.type],
    ["Categorie", project.category]
  ].forEach(([label, value]) => {
    if (!value) return;
    const item = document.createElement("span");
    item.innerHTML = `<strong>${label}</strong>${value}`;
    meta.append(item);
  });

  copy.append(tag, title, description, meta);

  if (project.href) {
    const external = document.createElement("a");
    external.className = "project-external-link";
    external.href = project.href;
    external.target = "_blank";
    external.rel = "noreferrer";
    external.textContent = "Ouvrir le lien du projet";
    copy.append(external);
  }

  const pdfLinks = Array.isArray(project.pdfLinks)
    ? project.pdfLinks.filter((link) => link && link.url)
    : project.pdfUrl
      ? [{ url: project.pdfUrl, label: project.pdfLabel }]
      : [];
  if (pdfLinks.length) {
    const linkGroup = document.createElement("div");
    linkGroup.className = "project-link-group";
    pdfLinks.forEach((link) => {
      const pdf = document.createElement("a");
      pdf.className = "project-external-link secondary";
      pdf.href = link.url;
      pdf.target = "_blank";
      pdf.rel = "noreferrer";
      pdf.textContent = text(link.label, "Voir le PDF complet");
      linkGroup.append(pdf);
    });
    copy.append(linkGroup);
  }

  const visual = document.createElement("div");
  visual.className = "project-detail-visual";
  if (project.imageUrl) {
    const image = document.createElement("img");
    image.src = project.imageUrl;
    image.alt = "";
    visual.append(image);
  }

  hero.append(copy, visual);
  section.append(back, hero);

  const body = document.createElement("div");
  body.className = "project-detail-body";

  const tasks = Array.isArray(project.tasks) ? project.tasks.filter(Boolean) : [];
  const skills = Array.isArray(project.skills) ? project.skills.filter(Boolean) : [];

  if (tasks.length) {
    const block = document.createElement("article");
    block.className = "project-detail-block";
    block.innerHTML = "<h2>Taches realisees</h2>";
    block.append(renderList(tasks, "project-detail-list"));
    body.append(block);
  }

  if (skills.length) {
    const block = document.createElement("article");
    block.className = "project-detail-block";
    block.innerHTML = "<h2>Competences mobilisees</h2>";
    const skillList = document.createElement("div");
    skillList.className = "project-skill-list detail";
    skills.forEach((skill) => {
      const item = document.createElement("span");
      item.textContent = skill;
      skillList.append(item);
    });
    block.append(skillList);
    body.append(block);
  }

  section.append(body);

  const gallery = Array.isArray(project.gallery) ? project.gallery.filter(Boolean) : [];
  if (gallery.length) {
    const gallerySection = document.createElement("section");
    gallerySection.className = "project-gallery";
    const galleryTitle = document.createElement("h2");
    galleryTitle.textContent = "Apercus de l'identite visuelle";
    const galleryGrid = document.createElement("div");
    galleryGrid.className = "project-gallery-grid";
    gallery.forEach((src, index) => {
      const link = document.createElement("a");
      link.href = src;
      link.target = "_blank";
      link.rel = "noreferrer";
      const image = document.createElement("img");
      image.src = src;
      image.alt = `Apercu ${index + 1} - ${text(project.title, "projet")}`;
      image.loading = "lazy";
      link.append(image);
      galleryGrid.append(link);
    });
    gallerySection.append(galleryTitle, galleryGrid);
    section.append(gallerySection);
  }

  main.append(section);
  window.scrollTo({ top: 0 });
  return true;
}

function toFirestoreFields(payload) {
  return Object.fromEntries(
    Object.entries(payload).map(([key, value]) => {
      if (value instanceof Date) return [key, { timestampValue: value.toISOString() }];
      return [key, { stringValue: String(value ?? "") }];
    })
  );
}

async function saveContactMessage(payload) {
  const baseUrl = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/contactMessages`;
  const url = new URL(baseUrl);
  url.searchParams.set("key", firebaseConfig.apiKey);

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fields: toFirestoreFields(payload) })
  });

  if (!response.ok) {
    throw new Error(`Firestore contact HTTP ${response.status}`);
  }
}

function setupContactForm() {
  const form = document.querySelector("[data-contact-form]");
  const status = document.querySelector("[data-contact-status]");
  if (!form || !status) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submit = form.querySelector("button[type='submit']");
    const data = new FormData(form);
    const payload = {
      name: text(data.get("name")),
      email: text(data.get("email")),
      phone: text(data.get("phone")),
      subject: text(data.get("subject")),
      message: text(data.get("message")),
      source: "portfolio",
      createdAt: new Date()
    };

    status.className = "form-status";
    status.textContent = "";

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      status.classList.add("error");
      status.textContent = "Merci de remplir les champs obligatoires.";
      return;
    }

    try {
      submit.disabled = true;
      status.textContent = "Envoi en cours...";
      await saveContactMessage(payload);
      form.reset();
      status.classList.add("success");
      status.textContent = "Message envoyé. Merci, je vous répondrai rapidement.";
    } catch (error) {
      console.error("Contact form failed", error);
      status.classList.add("error");
      status.textContent = "Impossible d'envoyer le message pour le moment. Vous pouvez utiliser l'email direct.";
    } finally {
      submit.disabled = false;
    }
  });
}

async function loadProjects() {
  const list = document.querySelector("[data-projects-list]");
  if (!list) return;

  try {
    let projects = await fetchFirestoreProjects();
    document.documentElement.dataset.projectsSource = "firestore";

    if (!projects.length) {
      const localData = await fetchLocalProjects();
      projects = localData.projects;
      document.documentElement.dataset.projectsSource = `${localData.source}-fallback`;
    }

    list.replaceChildren();

    if (!projects.length) {
      const empty = document.createElement("div");
      empty.className = "project-state";
      empty.textContent = "Aucun projet publié pour le moment.";
      list.append(empty);
      return;
    }

    projects.forEach((project) => list.append(renderProject(project)));
  } catch (error) {
    console.error("Project loading failed", error);
    try {
      const localData = await fetchLocalProjects();
      document.documentElement.dataset.projectsSource = `${localData.source}-fallback`;
      list.replaceChildren();
      localData.projects.forEach((project) => list.append(renderProject(project)));
    } catch {
      list.replaceChildren();
      const errorState = document.createElement("div");
      errorState.className = "project-state";
      errorState.textContent = "Impossible de charger les projets.";
      list.append(errorState);
    }
  }
}

async function loadProjectsV2() {
  const list = document.querySelector("[data-projects-list]");

  try {
    let projects = await fetchFirestoreProjects();
    document.documentElement.dataset.projectsSource = "firestore";

    if (!projects.length) {
      const localData = await fetchLocalProjects();
      projects = localData.projects;
      document.documentElement.dataset.projectsSource = `${localData.source}-fallback`;
    }

    allProjects = projects;

    if (renderProjectDetail(projects)) return;
    if (!list) return;

    if (!allProjects.length) {
      list.replaceChildren();
      const empty = document.createElement("div");
      empty.className = "project-state";
      empty.textContent = "Aucun projet publie pour le moment.";
      list.append(empty);
      return;
    }

    setupProjectControls();
    renderProjectGrid();
  } catch (error) {
    console.error("Project loading failed", error);
    try {
      const localData = await fetchLocalProjects();
      document.documentElement.dataset.projectsSource = `${localData.source}-fallback`;
      allProjects = localData.projects;
      if (renderProjectDetail(allProjects)) return;
      renderProjectGrid();
    } catch {
      if (!list) return;
      list.replaceChildren();
      const errorState = document.createElement("div");
      errorState.className = "project-state";
      errorState.textContent = "Impossible de charger les projets.";
      list.append(errorState);
    }
  }
}

let chatAudioPlayed = false;
let chatMessagesHistory = [];
let chatTooltipTimer = null;

async function playChatChime() {
  if (chatAudioPlayed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return false;

  try {
    const context = new AudioContext();
    if (context.state === "suspended") {
      await context.resume().catch(() => undefined);
    }

    if (context.state !== "running") {
      await context.close().catch(() => undefined);
      return false;
    }

    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.055, context.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.42);
    gain.connect(context.destination);

    [523.25, 659.25, 783.99].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, context.currentTime + index * 0.065);
      oscillator.connect(gain);
      oscillator.start(context.currentTime + index * 0.065);
      oscillator.stop(context.currentTime + 0.36 + index * 0.04);
    });

    window.setTimeout(() => context.close().catch(() => undefined), 700);
    chatAudioPlayed = true;
    return true;
  } catch {
    chatAudioPlayed = false;
    return false;
  }
}

function closeChatbot() {
  const widget = document.querySelector("[data-chatbot]");
  const panel = document.querySelector("[data-chat-panel]");
  const launcher = document.querySelector("[data-chat-launcher]");
  if (!widget || !panel || !launcher) return;

  widget.classList.remove("chatbot-open");
  panel.setAttribute("aria-hidden", "true");
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-label", "Ouvrir l'assistant IA");
}

function setChatbotOpen(isOpen) {
  const widget = document.querySelector("[data-chatbot]");
  const panel = document.querySelector("[data-chat-panel]");
  const launcher = document.querySelector("[data-chat-launcher]");
  const tooltip = document.querySelector("[data-chat-tooltip]");
  const input = document.querySelector("[data-chat-input]");
  if (!widget || !panel || !launcher) return;

  widget.classList.toggle("chatbot-open", isOpen);
  panel.setAttribute("aria-hidden", String(!isOpen));
  launcher.setAttribute("aria-expanded", String(isOpen));
  launcher.setAttribute("aria-label", isOpen ? "Fermer l'assistant IA" : "Ouvrir l'assistant IA");
  if (isOpen) {
    hideChatTooltip();
  } else {
    tooltip?.classList.remove("is-visible");
  }

  if (isOpen) {
    void playChatChime();
    window.setTimeout(() => input?.focus(), 120);
  }
}

function hideChatTooltip() {
  const tooltip = document.querySelector("[data-chat-tooltip]");
  window.clearTimeout(chatTooltipTimer);
  tooltip?.classList.remove("is-visible");
}

function showChatTooltip(durationMs = 5000) {
  const tooltip = document.querySelector("[data-chat-tooltip]");
  const widget = document.querySelector("[data-chatbot]");
  if (!tooltip || widget?.classList.contains("chatbot-open")) return;

  tooltip.classList.add("is-visible");
  window.clearTimeout(chatTooltipTimer);
  if (durationMs > 0) {
    chatTooltipTimer = window.setTimeout(hideChatTooltip, durationMs);
  }
}

function addChatMessage(role, content, extraClass = "") {
  const messages = document.querySelector("[data-chat-messages]");
  if (!messages) return null;

  const message = document.createElement("article");
  message.className = ["chatbot-message", role, extraClass].filter(Boolean).join(" ");
  message.textContent = content;
  messages.append(message);
  messages.scrollTop = messages.scrollHeight;
  return message;
}

function setChatStatus(message = "") {
  const status = document.querySelector("[data-chat-status]");
  if (status) status.textContent = message;
}

function resizeChatInput(input) {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 118)}px`;
}

async function sendChatMessage(message) {
  const form = document.querySelector("[data-chat-form]");
  const input = document.querySelector("[data-chat-input]");
  const submit = form?.querySelector("button[type='submit']");
  const cleanMessage = text(message);

  if (!cleanMessage) {
    setChatStatus("Merci d'ecrire une question.");
    return;
  }

  setChatbotOpen(true);
  setChatStatus("");
  addChatMessage("user", cleanMessage);
  chatMessagesHistory.push({ role: "user", content: cleanMessage });
  chatMessagesHistory = chatMessagesHistory.slice(-8);
  const loadingMessage = addChatMessage("bot", "", "loading");

  try {
    if (submit) submit.disabled = true;
    if (input) input.disabled = true;

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: cleanMessage,
        history: chatMessagesHistory.slice(0, -1)
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error ?? `HTTP ${response.status}`);
    }

    const reply = text(data.reply, "Je n'ai pas pu formuler de reponse pour le moment.");
    loadingMessage?.remove();
    addChatMessage("bot", reply);
    chatMessagesHistory.push({ role: "assistant", content: reply });
    chatMessagesHistory = chatMessagesHistory.slice(-8);
  } catch (error) {
    console.error("Chatbot failed", error);
    loadingMessage?.remove();
    addChatMessage("bot", "Je ne peux pas repondre pour le moment. Vous pouvez contacter Abdoul via le formulaire ou par email.");
    setChatStatus(error.message || "Erreur chatbot.");
  } finally {
    if (submit) submit.disabled = false;
    if (input) {
      input.disabled = false;
      input.value = "";
      resizeChatInput(input);
      input.focus();
    }
  }
}

function setupChatbot() {
  const widget = document.querySelector("[data-chatbot]");
  const launcher = document.querySelector("[data-chat-launcher]");
  const closeButton = document.querySelector("[data-chat-close]");
  const form = document.querySelector("[data-chat-form]");
  const input = document.querySelector("[data-chat-input]");
  const promptButtons = document.querySelectorAll("[data-chat-prompt]");
  if (!widget || !launcher || !form || !input) return;

  window.setTimeout(() => void playChatChime(), 1050);
  window.setTimeout(() => showChatTooltip(5000), 900);

  const retryChimeAfterAutoplayBlock = () => {
    void playChatChime();
  };

  window.addEventListener("pointerdown", retryChimeAfterAutoplayBlock, { once: true });
  window.addEventListener("keydown", retryChimeAfterAutoplayBlock, { once: true });
  launcher.addEventListener("mouseenter", () => {
    void playChatChime();
    showChatTooltip(0);
  });

  widget.addEventListener("mouseleave", hideChatTooltip);
  launcher.addEventListener("focus", () => showChatTooltip(5000));
  launcher.addEventListener("blur", hideChatTooltip);

  launcher.addEventListener("click", () => {
    void playChatChime();
    setChatbotOpen(!widget.classList.contains("chatbot-open"));
  });

  closeButton?.addEventListener("click", closeChatbot);

  promptButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const prompt = button.getAttribute("data-chat-prompt");
      if (prompt) sendChatMessage(prompt);
    });
  });

  input.addEventListener("input", () => resizeChatInput(input));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendChatMessage(input.value);
  });
}

fetch("/api/portfolio")
  .then((response) => response.json())
  .then((data) => {
    document.documentElement.dataset.contentSource = data.source;
  })
  .catch(() => {
    document.documentElement.dataset.contentSource = "local";
  });

setupThemeToggle();
loadProjectsV2();
setupContactForm();
setupChatbot();
