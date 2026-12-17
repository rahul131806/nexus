require("dotenv").config();
const path = require("path");
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const gamesData = require("./games");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.disable("x-powered-by");

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          "https://cdn.tailwindcss.com",
          "https://*.ogads.com",
          "https://*.yourdomain.com"
        ],
        styleSrc: [
          "'self'",
          "'unsafe-inline'",
          "https://cdn.tailwindcss.com",
          "https://cdnjs.cloudflare.com"
        ],
        fontSrc: ["'self'", "https://cdnjs.cloudflare.com", "data:"],
        imgSrc: ["'self'", "https:", "data:"],
        connectSrc: ["'self'", "https:"],
        frameSrc: ["'self'", "https:"]
      }
    }
  })
);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

app.get("/", (req, res) => {
  res.render("index", {
    games: gamesData,
    ogadsScriptUrl: process.env.OGADS_SCRIPT_URL || "",
    ogadsDirectUrl: process.env.OGADS_DIRECT_URL || "https://apptrck.org/cl/i/4owq51"
  });
});

app.get("/go", (req, res) => {
  const target = process.env.UNLOCK_REDIRECT_URL;
  if (!target || !target.startsWith("https://")) {
    return res.status(400).send("Redirect URL not configured.");
  }
  return res.redirect(302, target);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;