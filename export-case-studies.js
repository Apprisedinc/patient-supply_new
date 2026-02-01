#!/usr/bin/env node
/**
 * Export all case studies from MongoDB to a JSON file.
 * Run this on the PC that has the correct case studies.
 *
 * Usage: node export-case-studies.js [output-file.json]
 * Default output: case-studies-export.json (in this folder)
 *
 * Then copy that file to your other PC and run: node import-case-studies.js case-studies-export.json
 */
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { MongoClient } = require("mongodb");

const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "casestudies";

const outPath = path.resolve(process.argv[2] || "case-studies-export.json");

async function main() {
  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  await client.connect();
  const col = client.db(dbName).collection(colName);

  const list = await col.find({}).sort({ order: 1 }).toArray();

  // Convert _id to string so JSON is readable/portable
  const forJson = list.map((doc) => {
    const d = { ...doc };
    if (d._id) d._id = d._id.toString();
    return d;
  });

  fs.writeFileSync(outPath, JSON.stringify(forJson, null, 2), "utf8");
  await client.close();

  console.log("Exported", list.length, "case studies to:", outPath);
  console.log("\nNext: copy this file to your other PC, then run:");
  console.log("  node import-case-studies.js case-studies-export.json");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
