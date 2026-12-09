const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGO_URI);
let db;

async function connectMongo() {
  await client.connect();
  db = client.db(process.env.MONGO_DB || "logsdb");
  console.log("mongodb połączone");
  return db;
}

function getDb() {
  if (!db) throw new Error("nie ma mongo");
  return db;
}

module.exports = { connectMongo, getDb };