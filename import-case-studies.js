#!/usr/bin/env node
/**
 * Upload case studies from a JSON file into MongoDB.
 * Usage: node import-case-studies.js [path-to-file.json]
 * Default file: case-studies.json (in this folder)
 *
 * JSON format: array of case study objects, e.g.
 * [ { "title": "...", "url": "my-slug", "shortdesc": "...", ... }, ... ]
 * Optional: include "order" (number) to set display order.
 */
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { MongoClient } = require("mongodb");

const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "casestudies";

const jsonPath = path.resolve(process.argv[2] || "case-studies.json");

async function main() {
  if (!fs.existsSync(jsonPath)) {
    console.error("File not found:", jsonPath);
    console.error("Usage: node import-case-studies.js [path-to-file.json]");
    console.error("Create case-studies.json (array of case study objects) or export from another PC first.");
    process.exit(1);
  }

  const raw = fs.readFileSync(jsonPath, "utf8");
  let list;
  try {
    list = JSON.parse(raw);
  } catch (e) {
    console.error("Invalid JSON in", jsonPath, e.message);
    process.exit(1);
  }

  if (!Array.isArray(list)) {
    console.error("JSON must be an array of case study objects.");
    process.exit(1);
  }

  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  await client.connect();
  const col = client.db(dbName).collection(colName);

  let inserted = 0;
  let updated = 0;
  for (let i = 0; i < list.length; i++) {
    const doc = list[i];
    delete doc._id; // let MongoDB create new _id when inserting
    const url = (doc.url || "").trim().toLowerCase().replace(/\s+/g, "-");
    if (!url) {
      console.warn("Skipping item with no url at index", i);
      continue;
    }
    doc.url = url;
    if (doc.order === undefined || doc.order === null) doc.order = i;

    const existing = await col.findOne({ url: { $regex: "^" + url + "$", $options: "i" } });
    if (existing) {
      await col.updateOne(
        { _id: existing._id },
        { $set: doc }
      );
      updated++;
      console.log("Updated:", doc.title || url);
    } else {
      await col.insertOne(doc);
      inserted++;
      console.log("Inserted:", doc.title || url);
    }
  }

  await client.close();
  console.log("\nDone. Inserted:", inserted, "Updated:", updated);
  console.log("Refresh your site and dashboard to see changes.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
