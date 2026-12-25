/* Gera o post de Boas Festas da VELIDI.AI.
 *   node marketing/natal/render.js   (na raiz do repositório)
 * Saída em marketing/natal/out/: natal-feed-1080x1350.png e natal-story-1080x1920.png */
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.join(__dirname, "out");
const PORT = 5631;
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: ROOT, stdio: "ignore" });
  await new Promise((r) => setTimeout(r, 900));
  const browser = await chromium.launch();
  try {
    for (const [q, name, h] of [["", "natal-feed-1080x1350.png", 1350], ["?story", "natal-story-1080x1920.png", 1920]]) {
      const p = await browser.newPage({ viewport: { width: 1080, height: h }, deviceScaleFactor: 1 });
      await p.goto(`http://localhost:${PORT}/marketing/natal/src/natal.html${q}`, { waitUntil: "networkidle" });
      await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
      await p.locator("#card").screenshot({ path: path.join(OUT, name) });
      console.log("ok", name);
    }
  } finally { await browser.close(); server.kill(); }
})();
