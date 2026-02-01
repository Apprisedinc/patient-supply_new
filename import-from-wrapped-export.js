#!/usr/bin/env node
/**
 * Import case studies from a wrapped MongoDB export (with _collections wrapper).
 * Usage: node import-from-wrapped-export.js path/to/mongodb-export.json
 */
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { MongoClient } = require("mongodb");

const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "casestudies";

const jsonPath = path.resolve(process.argv[2] || "mongodb-export.json");

async function main() {
  if (!fs.existsSync(jsonPath)) {
    console.error("File not found:", jsonPath);
    process.exit(1);
  }

  const raw = fs.readFileSync(jsonPath, "utf8");
  let data;
  try {
    data = JSON.parse(raw);
  } catch (e) {
    console.error("Invalid JSON:", e.message);
    process.exit(1);
  }

  // Extract casestudies array from wrapped format
  let list;
  if (data._collections && data._collections.casestudies) {
    list = data._collections.casestudies;
  } else if (Array.isArray(data)) {
    list = data;
  } else {
    console.error("Expected {_collections: {casestudies: [...]}} or array format");
    process.exit(1);
  }

  console.log(`Found ${list.length} case studies in ${jsonPath}`);

  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  await client.connect();
  const col = client.db(dbName).collection(colName);

  let inserted = 0;
  let updated = 0;
  for (let i = 0; i < list.length; i++) {
    const doc = list[i];
    delete doc._id; // let MongoDB create new _id
    const url = (doc.url || "").trim().toLowerCase().replace(/\s+/g, "-");
    if (!url) {
      console.warn("Skipping item with no url at index", i);
      continue;
    }
    doc.url = url;
    if (doc.order === undefined || doc.order === null) doc.order = i;

    const existing = await col.findOne({ url: { $regex: "^" + url + "$", $options: "i" } });
    if (existing) {
      await col.updateOne({ _id: existing._id }, { $set: doc });
      updated++;
      console.log("Updated:", doc.title || url);
    } else {
      await col.insertOne(doc);
      inserted++;
      console.log("Inserted:", doc.title || url);
    }
  }

  await client.close();
  console.log("\n✓ Done. Inserted:", inserted, "Updated:", updated);
  console.log("Refresh your site and dashboard to see changes.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
