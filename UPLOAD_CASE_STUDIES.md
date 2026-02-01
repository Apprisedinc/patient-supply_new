# How to Upload Case Studies to MongoDB

Case studies live in MongoDB (database: `apprised-dashboard`, collection: `casestudies`). Git does **not** sync the database—only code. Here are ways to get case studies into MongoDB.

---

## Sync from your “good” PC to this PC (recommended)

**On the PC where case studies look correct:**

1. Open the project folder in a terminal.
2. Run:
   ```bash
   node export-case-studies.js
   ```
   This creates **`case-studies-export.json`** in the project folder with all case studies and their order.

3. Copy that file to this PC (USB drive, OneDrive, Google Drive, email, etc.).

**On this PC (where they’re messed up):**

1. Put **`case-studies-export.json`** in the project folder (same folder as `import-case-studies.js`).
2. Make sure MongoDB is running.
3. Run:
   ```bash
   node import-case-studies.js case-studies-export.json
   ```
4. Refresh the site and dashboard. You should see the same case studies and order as on the other PC.

Do this whenever you’ve made case study changes on the good PC and want this PC to match.

---

## 1. Use the dashboard (add/edit in the UI)

1. Start the site: `npm run dev`
2. Open **http://localhost:3000/dashboard/login** and log in
3. Go to **Case Studies**
4. Add a new case study or edit existing ones. Order can be changed by dragging in the dashboard.

Everything you save there is stored in MongoDB.

---

## 2. Seed with the default list

The repo includes a fixed list of case studies in `seed-case-studies.js`. This **replaces** all existing case studies.

```bash
node seed-case-studies.js
```

**Requires:** MongoDB running locally and `DB` in `.env` (or default `mongodb://localhost:27017/apprised-dashboard`).

---

## 3. Import from a JSON file

Use this when you have a JSON file of case studies (e.g. exported from another PC or backup).

1. Create a JSON file (e.g. `case-studies.json`) with an **array** of case study objects. Each object should have at least:
   - `title`
   - `url` (slug, e.g. `"short-par-4"`)
   - `shortdesc`
   - Optional: `order` (number), `logo`, `fullpagedesktop`, `service1`, `service2`, etc.

2. Run:

```bash
node import-case-studies.js case-studies.json
```

If you omit the filename, it looks for `case-studies.json` in the project folder.

- **New url:** document is inserted
- **Existing url:** document is updated

---

## 4. Sync from another PC (same as top section)

Use the steps at the top: on the good PC run **`node export-case-studies.js`**, copy **`case-studies-export.json`** to this PC, then run **`node import-case-studies.js case-studies-export.json`**.

---

## Quick reference

| Goal                         | Command / Action                                      |
|-----------------------------|--------------------------------------------------------|
| Add/edit via UI             | Dashboard → Case Studies                              |
| Load default seed list      | `node seed-case-studies.js`                           |
| Import from JSON file       | `node import-case-studies.js [file.json]`            |
| Fix order (e.g. Short Par 4 first) | `node set-order-shortpar4-then-nzlabs.js`     |

Make sure **MongoDB is running** before seeding or importing (e.g. start MongoDB service or `mongod`).
