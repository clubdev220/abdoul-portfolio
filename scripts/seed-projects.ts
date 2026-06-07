import { applicationDefault, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { projects } from "./project-data.js";

if (!process.env.GOOGLE_APPLICATION_CREDENTIALS && !process.env.FIREBASE_CONFIG) {
  throw new Error("Configure GOOGLE_APPLICATION_CREDENTIALS or FIREBASE_CONFIG before seeding Firestore.");
}

if (!getApps().length) {
  initializeApp({
    credential: applicationDefault(),
    projectId: process.env.FIREBASE_PROJECT_ID ?? "abdoul-portfolio-sva"
  });
}

const db = getFirestore();
const batch = db.batch();

for (const project of projects) {
  const { id, ...data } = project;
  batch.set(db.collection("projects").doc(id), data, { merge: true });
}

await batch.commit();
console.log(`Seeded ${projects.length} projects into Firestore collection "projects".`);
