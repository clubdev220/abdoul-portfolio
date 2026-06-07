import express from "express";
import { applicationDefault, getApps, initializeApp } from "firebase-admin/app";
import {
  Firestore,
  QueryDocumentSnapshot,
  getFirestore as getAdminFirestore
} from "firebase-admin/firestore";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { projects as localProjects } from "../scripts/project-data.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");

const app = express();
const port = Number(process.env.PORT ?? 3000);
const openRouterModel = process.env.OPENROUTER_MODEL ?? "inclusionai/ling-2.6-flash";
const openRouterTimeoutMs = Number(process.env.OPENROUTER_TIMEOUT_MS ?? 18000);
const chatRateLimitWindowMs = 60_000;
const chatRateLimitMax = 12;
const chatRequests = new Map<string, number[]>();

type FirebaseProject = Partial<(typeof localProjects)[number]> & {
  id: string;
  published?: boolean;
};

type ChatRole = "user" | "assistant";

type ChatMessage = {
  role: ChatRole;
  content: string;
};

type OpenRouterChoice = {
  message?: {
    content?: string;
  };
};

type OpenRouterResponse = {
  choices?: OpenRouterChoice[];
  error?: {
    message?: string;
  };
};


app.use(express.json({ limit: "24kb" }));
app.use(express.static(publicDir, { extensions: ["html"] }));

function connectFirestore(): Firestore | null {
  if (!process.env.GOOGLE_APPLICATION_CREDENTIALS && !process.env.FIREBASE_CONFIG) {
    return null;
  }

  if (!getApps().length) {
    initializeApp({
      credential: applicationDefault()
    });
  }

  return getAdminFirestore();
}

app.get("/api/portfolio", async (_req, res) => {
  const fallback = {
    name: "Abdoul Hamid COMPAORÃ‰",
    role: "Co-fondateur Studio Voix d'Afrique | IntÃ©grateur IA & Agentic AI",
    email: "abdoulhamidouofficiel@gmail.com",
    source: "local"
  };

  try {
    const db = connectFirestore();
    if (!db) {
      res.json(fallback);
      return;
    }

    const doc = await db.collection("portfolio").doc("abdoul-hamid-compaore").get();
    res.json(doc.exists ? { ...fallback, ...doc.data(), source: "firestore" } : fallback);
  } catch (error) {
    console.error("Firestore read failed", error);
    res.status(200).json(fallback);
  }
});

app.get("/api/projects", async (_req, res) => {
  try {
    const db = connectFirestore();
    if (!db) {
      res.json({ source: "local", projects: localProjects });
      return;
    }

    const snapshot = await db.collection("projects").orderBy("sortOrder", "asc").get();
    const projects = snapshot.docs
      .map((doc: QueryDocumentSnapshot) => ({ id: doc.id, ...doc.data() }))
      .filter((project: FirebaseProject) => project.published !== false);
    res.json({ source: "firestore", projects });
  } catch (error) {
    console.error("Firestore projects read failed", error);
    res.status(200).json({ source: "local", projects: localProjects });
  }
});

function getRequestKey(req: express.Request): string {
  return req.ip || req.socket.remoteAddress || "unknown";
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const activeRequests = (chatRequests.get(key) ?? []).filter((timestamp) => now - timestamp < chatRateLimitWindowMs);
  if (activeRequests.length >= chatRateLimitMax) {
    chatRequests.set(key, activeRequests);
    return true;
  }

  activeRequests.push(now);
  chatRequests.set(key, activeRequests);
  return false;
}

function normalizeChatText(value: unknown): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function normalizeChatHistory(value: unknown): ChatMessage[] {
  if (!Array.isArray(value)) return [];

  return value
    .slice(-8)
    .map((message) => {
      if (!message || typeof message !== "object") return null;
      const role = "role" in message ? message.role : "";
      const content = normalizeChatText("content" in message ? message.content : "");
      if ((role !== "user" && role !== "assistant") || !content) return null;
      return { role, content: content.slice(0, 900) };
    })
    .filter((message): message is ChatMessage => Boolean(message));
}

function buildChatSystemPrompt(): string {
  return [
    "Tu es l'assistant IA du portfolio d'Abdoul Hamid COMPAORE.",
    "Reponds en francais par defaut, avec un ton professionnel, direct et chaleureux.",
    "Reste centre sur Abdoul, Studio Voix d'Afrique, CO Digitale, l'integration IA et Agentic AI, la post-production audio, le doublage, le montage video, la creation de contenu, le developpement web, les projets recents et les coordonnees.",
    "Services IA: agents IA autonomes, automatisation de workflows, integration entreprise, IA creative, IA audio et conseil IA.",
    "Services principaux: post-production audio et doublage, montage video, creation de contenu, developpement web WordPress/WooCommerce et integrations sur mesure.",
    "Projets connus: Iyuno Doublage, AFD Sommet Africa Forward, Bonjael E-commerce, Festival Les Voix du Faso.",
    "Contact: abdoulhamidouofficiel@gmail.com, abdoulhamidou@abdouliatech.com, telephone 438 467 1545, portfolio abdouliatech.com.",
    "Si une personne decrit un besoin concret, invite-la a remplir le formulaire de contact du site.",
    "Ne donne pas de tarifs, de disponibilites ou de promesses contractuelles non presents dans le site.",
    "Si la question sort du portfolio, reponds brievement puis ramene vers les services et le contact."
  ].join(" ");
}

app.post("/api/chat", async (req, res) => {
  const requestKey = getRequestKey(req);
  if (isRateLimited(requestKey)) {
    res.status(429).json({
      error: "Trop de messages en peu de temps. Merci de reessayer dans une minute."
    });
    return;
  }

  const message = normalizeChatText(req.body?.message);
  if (!message) {
    res.status(400).json({ error: "Le message est requis." });
    return;
  }

  if (message.length > 1200) {
    res.status(400).json({ error: "Le message est trop long. Merci de le raccourcir." });
    return;
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    res.status(503).json({
      error: "Le chatbot IA n'est pas encore configure. Ajoutez OPENROUTER_API_KEY cote serveur."
    });
    return;
  }

  const history = normalizeChatHistory(req.body?.history);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), openRouterTimeoutMs);

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.SITE_URL ?? "http://localhost:3000",
        "X-Title": "Portfolio Abdoul Hamid COMPAORE"
      },
      body: JSON.stringify({
        model: openRouterModel,
        messages: [
          { role: "system", content: buildChatSystemPrompt() },
          ...history,
          { role: "user", content: message }
        ],
        temperature: 0.35,
        max_tokens: 520
      })
    });

    const data = (await response.json().catch(() => ({}))) as OpenRouterResponse;
    if (!response.ok) {
      console.error("OpenRouter chat failed", response.status, data.error?.message ?? data);
      res.status(502).json({
        error: "Le chatbot IA n'a pas pu repondre pour le moment."
      });
      return;
    }

    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      res.status(502).json({
        error: "Le chatbot IA a retourne une reponse vide."
      });
      return;
    }

    res.json({ reply, model: openRouterModel });
  } catch (error) {
    console.error("OpenRouter chat request failed", error);
    res.status(504).json({
      error: "Le chatbot IA met trop de temps a repondre. Merci de reessayer."
    });
  } finally {
    clearTimeout(timeout);
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.listen(port, () => {
  console.log(`Portfolio Abdoul running at http://localhost:${port}`);
});

