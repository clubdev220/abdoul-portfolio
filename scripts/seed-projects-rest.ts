import { execFileSync } from "node:child_process";
import { projects } from "./project-data.js";

type FirebaseLogin = {
  result: Array<{
    tokens: {
      access_token: string;
    };
  }>;
};

const projectId = "abdoul-portfolio-sva";
const firebaseApiKey = "AIzaSyDqyx4CgiYGVi0Y-fuDlkan327HK9184kA";
const seedWithApiKey = process.env.FIREBASE_SEED_WITH_API_KEY === "true";

function toFirestoreValue(value: unknown): Record<string, unknown> {
  if (Array.isArray(value)) {
    return { arrayValue: { values: value.map((item) => toFirestoreValue(item)) } };
  }
  if (value && typeof value === "object") {
    return {
      mapValue: {
        fields: Object.fromEntries(
          Object.entries(value as Record<string, unknown>).map(([key, item]) => [key, toFirestoreValue(item)])
        )
      }
    };
  }
  if (typeof value === "boolean") return { booleanValue: value };
  if (typeof value === "number" && Number.isInteger(value)) return { integerValue: String(value) };
  if (typeof value === "number") return { doubleValue: value };
  return { stringValue: String(value ?? "") };
}

let accessToken = "";

if (!seedWithApiKey) {
  const loginCommand =
    process.platform === "win32"
      ? (["cmd.exe", ["/c", "firebase", "login:list", "--json"]] as const)
      : (["firebase", ["login:list", "--json"]] as const);
  const login = JSON.parse(execFileSync(loginCommand[0], loginCommand[1], { encoding: "utf8" })) as FirebaseLogin;
  accessToken = login.result[0]?.tokens.access_token;

  if (!accessToken) {
    throw new Error("No Firebase CLI access token found. Run `firebase login` first.");
  }
}

for (const project of projects) {
  const fields = Object.fromEntries(
    Object.entries(project)
      .filter(([key]) => key !== "id")
      .map(([key, value]) => [key, toFirestoreValue(value)])
  );

  const url = new URL(
    `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/projects/${project.id}`
  );
  if (seedWithApiKey) url.searchParams.set("key", firebaseApiKey);

  const response = await fetch(url, {
    method: "PATCH",
    headers: {
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      "Content-Type": "application/json; charset=utf-8"
    },
    body: JSON.stringify({ fields })
  });

  if (!response.ok) {
    throw new Error(`Failed to seed ${project.id}: ${response.status} ${await response.text()}`);
  }
}

console.log(`Seeded ${projects.length} project documents into Firestore.`);
