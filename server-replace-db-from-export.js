#!/usr/bin/env node
/**
 * Replace casestudies collection with mongodb-export.json.
 * Run on server: node server-replace-db-from-export.js
 */
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { MongoClient } = require("mongodb");

const url = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";
const jsonPath = path.join(__dirname, "mongodb-export.json");

async function main() {
  if (!fs.existsSync(jsonPath)) {
    console.error("mongodb-export.json not found in", __dirname);
    process.exit(1);
  }

  const raw = fs.readFileSync(jsonPath, "utf8");
  const data = JSON.parse(raw);
  const list = data._collections && data._collections.casestudies
    ? data._collections.casestudies
    : Array.isArray(data) ? data : [];

  if (!list.length) {
    console.error("No casestudies array in file");
    process.exit(1);
  }

  const client = new MongoClient(url, { useUnifiedTopology: true });
  await client.connect();
  const col = client.db("apprised-dashboard").collection("casestudies");

  const deleted = await col.deleteMany({});
  console.log("Deleted", deleted.deletedCount, "old documents");

  const toInsert = list.map((d) => {
    const x = { ...d };
    delete x._id;
    return x;
  });
  const result = await col.insertMany(toInsert);
  console.log("Inserted", result.insertedCount, "from mongodb-export.json");

  const nonArchived = toInsert.filter((d) => d.archived !== true).length;
  console.log("Non-archived count:", nonArchived, "(these are what the site shows)");

  await client.close();
  console.log("Done. Run: pm2 restart apprised-marketing");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
