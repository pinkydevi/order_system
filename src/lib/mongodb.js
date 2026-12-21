
import dns from "node:dns";
import { MongoClient } from "mongodb";

// Use reliable public DNS servers
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please add MONGODB_URI to .env.local");
}

const globalMongo = globalThis;

if (!globalMongo.mongoClientPromise) {
  const client = new MongoClient(uri);

  globalMongo.mongoClient = client;

  globalMongo.mongoClientPromise = client.connect().catch((error) => {
    globalMongo.mongoClient = null;
    globalMongo.mongoClientPromise = null;

    console.error("MongoDB Connection Failed:", error);
    throw error;
  });
}

export async function connectToMongoDB() {
  const client = await globalMongo.mongoClientPromise;

  console.log("MongoDB Connected Successfully!");

  return client;
}

export async function disconnectFromMongoDB() {
  if (globalMongo.mongoClient) {
    await globalMongo.mongoClient.close();

    globalMongo.mongoClient = null;
    globalMongo.mongoClientPromise = null;
  }
}
