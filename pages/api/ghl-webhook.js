require("dotenv").config();
const fetch = require("isomorphic-unfetch");

const GHL_WEBHOOK_URL =
  process.env.GHL_WEBHOOK_URL ||
  "https://services.leadconnectorhq.com/hooks/8O4NJZWTKjYmtRHIUWai/webhook-trigger/1c09723b-9879-47e7-b350-ff8b0d27b8a6";

export default async function ghlWebhookHandler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ sent: false, message: "Method not allowed" });
  }

  const safe = (s) => (s != null ? String(s).trim() : "");
  const { name, email, phone } = req.body || {};

  const nameVal = safe(name);
  const emailVal = safe(email);
  const phoneVal = safe(phone);

  if (!nameVal) {
    return res.status(400).json({ sent: false, message: "Full name is required." });
  }
  if (!emailVal) {
    return res.status(400).json({ sent: false, message: "Email is required." });
  }

  const [firstName, ...rest] = nameVal.split(/\s+/);
  const lastName = rest.length ? rest.join(" ") : "";

  const payload = {
    name: nameVal,
    firstName: firstName || nameVal,
    lastName,
    email: emailVal,
    phone: phoneVal || "",
  };

  try {
    const r = await fetch(GHL_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const text = await r.text();
    let data;
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = {};
    }

    if (!r.ok) {
      console.error("GHL webhook error:", r.status, text);
      return res.status(502).json({
        sent: false,
        message: data?.message || data?.status || `Webhook returned ${r.status}. Please try again.`,
      });
    }

    return res.status(200).json({ sent: true });
  } catch (err) {
    console.error("GHL webhook fetch error:", err.message);
    return res.status(500).json({
      sent: false,
      message: err.message || "Failed to submit. Please try again.",
    });
  }
}
