import "server-only";
import { MongoClient } from "mongodb";

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI is not configured");
}

// Reused across hot reloads in development so connections do not pile up.
globalThis.mongoClient ??= new MongoClient(process.env.MONGODB_URI);

export const db = globalThis.mongoClient.db(process.env.DB_NAME || "bechedaw");
