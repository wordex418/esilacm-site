const express = require("express");
const session = require("express-session");
const helmet = require("helmet");
const crypto = require("crypto");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const SITE_USERNAME = process.env.SITE_USERNAME;
const SITE_PASSWORD = process.env.SITE_PASSWORD;
const SESSION_SECRET = process.env.SESSION_SECRET;

if (!SITE_USERNAME || !SITE_PASSWORD || !SESSION_SECRET) {
  console.error("Missing SITE_USERNAME, SITE_PASSWORD, or SESSION_SECRET environment variable.");
  process.exit(1);
}

app.set("trust proxy", 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "10kb" }));
app.use(session({
  name: "blue_site_session",
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 8
  }
}));

function safeEqual(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

app.post("/api/login", (req, res) => {
  const { username, password } = req.body || {};
  if (safeEqual(username || "", SITE_USERNAME) && safeEqual(password || "", SITE_PASSWORD)) {
    req.session.authenticated = true;
    return req.session.save((err) => {
      if (err) return res.status(500).json({ ok: false, message: "Oturum açılamadı." });
      res.json({ ok: true });
    });
  }
  res.status(401).json({ ok: false, message: "Kullanıcı adı veya şifre yanlış." });
});

app.post("/api/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("blue_site_session");
    res.json({ ok: true });
  });
});

app.get("/api/session", (req, res) => {
  res.json({ authenticated: req.session.authenticated === true });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (req, res) => {
  res.sendFile(path.join(__dirname, "style.css"));
});

app.get("/script.js", (req, res) => {
  res.sendFile(path.join(__dirname, "script.js"));
});
});
app.use(express.static(__dirname));
app.listen(PORT, () => console.log(`Blue site running on port ${PORT}`));
