export default function contactHandler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ sent: false, message: "Method not allowed" });
  }

  require("dotenv").config();
  const nodemailer = require("nodemailer");

  const { name, email, phone, message: msg, link } = req.body || {};
  const message = (msg ?? link ?? "").trim();
  const safe = (s) => (s != null ? String(s).trim() : "");

  const nameVal = safe(name);
  const emailVal = safe(email);

  if (!nameVal) {
    return res.status(400).json({ sent: false, message: "Name is required." });
  }
  if (!emailVal) {
    return res.status(400).json({ sent: false, message: "Email is required." });
  }

  const password = process.env.emailpassword || process.env.EMAILPASSWORD;
  if (!password) {
    console.error("Contact API: Missing emailpassword / EMAILPASSWORD in .env");
    return res.status(500).json({
      sent: false,
      message: "Email is not configured. Please set emailpassword in .env.",
    });
  }

  const transporter = nodemailer.createTransport({
    port: 465,
    host: "smtp.gmail.com",
    auth: {
      user: "no-reply@apprisedemail.com",
      pass: password,
    },
    secure: true,
  });

  const mailData = {
    from: "no-reply@apprisedemail.com",
    to: "hudson@apprisedmarketing.com",
    subject: `Contact Form - New message from ${nameVal}`,
    text: `Name: ${nameVal}\nEmail: ${emailVal}\nPhone: ${safe(phone)}\n\nMessage:\n${message || "(none)"}`,
    html: `<p><strong>Name:</strong> ${nameVal}</p><p><strong>Email:</strong> ${emailVal}</p><p><strong>Phone:</strong> ${safe(phone)}</p><p><strong>Message:</strong></p><p>${(message || "(none)").replace(/\n/g, "<br/>")}</p>`,
  };

  transporter.sendMail(mailData, (err) => {
    if (err) {
      console.error("Contact API sendMail error:", err.message);
      return res.status(500).json({
        sent: false,
        message: err.message || "Failed to send email.",
      });
    }
    res.status(200).json({ sent: true });
  });
}
