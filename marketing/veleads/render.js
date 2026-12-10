/* Gera as peças de marketing do VELEADS.
 *   node marketing/veleads/render.js          (na raiz do repositório; precisa de Playwright e ffmpeg)
 *   node marketing/veleads/render.js banner   (só os banners)
 * Saída em marketing/veleads/out/:
 *   veleads-feed-1080x1350.png, veleads-story-1080x1920.png
 *   veleads-reels-1080x1920.mp4  (22 s, 30 fps, sem áudio: adicione a música no próprio Instagram) */
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.join(__dirname, "out");
const PORT = 5617;
const FPS = 30;
const only = process.argv[2];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: ROOT, stdio: "ignore" });
  await new Promise((r) => setTimeout(r, 900));
  const browser = await chromium.launch();
  const base = `http://localhost:${PORT}/marketing/veleads/src/`;
  try {
    // banners
    const b = await browser.newPage({ viewport: { width: 1200, height: 3400 }, deviceScaleFactor: 1 });
    await b.goto(base + "banner.html", { waitUntil: "networkidle" });
    await b.evaluate(() => document.fonts.ready); await b.waitForTimeout(400);
    await b.locator("#feed").screenshot({ path: path.join(OUT, "veleads-feed-1080x1350.png") });
    await b.locator("#story").screenshot({ path: path.join(OUT, "veleads-story-1080x1920.png") });
    console.log("banners ok");
    if (only === "banner") return;

    // vídeo: quadro a quadro com seek(t), direto para o ffmpeg
    const v = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    await v.goto(base + "video.html", { waitUntil: "networkidle" });
    await v.evaluate(() => document.fonts.ready); await v.waitForTimeout(400);
    const dur = await v.evaluate(() => window.DUR);
    const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "medium", "-crf", "18", "-movflags", "+faststart",
      path.join(OUT, "veleads-reels-1080x1920.mp4")], { stdio: ["pipe", "inherit", "inherit"] });
    const total = Math.round(dur * FPS);
    for (let i = 0; i < total; i++) {
      await v.evaluate((t) => window.seek(t), i / FPS);
      const buf = await v.screenshot({ type: "jpeg", quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
      if (i % 60 === 0) console.log(`quadro ${i}/${total}`);
    }
    ff.stdin.end();
    await new Promise((r) => ff.on("close", r));
    console.log("vídeo ok");
  } finally {
    await browser.close();
    server.kill();
  }
})();
