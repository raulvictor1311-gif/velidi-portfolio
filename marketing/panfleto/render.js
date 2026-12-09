/* Gera o panfleto A5 frente e verso a partir de src/panfleto.html.
 *   node marketing/panfleto/render.js     (na raiz do repositório; precisa de Playwright)
 * Saída em marketing/panfleto/out/:
 *   panfleto-velidi-a5.pdf → para a gráfica (154 × 216 mm = A5 + 3 mm de sangria, 2 páginas: frente e verso)
 *   previa-frente.png / previa-verso.png → conferência na tela, já sem a sangria */
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.join(__dirname, "out");
const PORT = 5614;
const MM = 96 / 25.4;   // px por mm em 96 dpi

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: ROOT, stdio: "ignore" });
  await new Promise((r) => setTimeout(r, 900));
  const browser = await browserLaunch();
  try {
    const url = `http://localhost:${PORT}/marketing/panfleto/src/panfleto.html`;
    // PDF vetorial para impressão
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    await page.pdf({ path: path.join(OUT, "panfleto-velidi-a5.pdf"), width: "154mm", height: "216mm", printBackground: true, preferCSSPageSize: true });
    console.log("pdf ok");
    // prévias em alta resolução, recortadas no tamanho final (sem sangria)
    const shot = await browser.newPage({ viewport: { width: Math.round(154 * MM), height: Math.round(216 * MM) }, deviceScaleFactor: 3 });
    await shot.goto(url, { waitUntil: "networkidle" });
    await shot.evaluate(() => document.fonts.ready);
    await shot.waitForTimeout(500);
    const sheets = await shot.$$(".sheet");
    for (const [i, name] of ["previa-frente", "previa-verso"].entries()) {
      const box = await sheets[i].boundingBox();
      await shot.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true, clip: { x: box.x + 3 * MM, y: box.y + 3 * MM, width: 148 * MM, height: 210 * MM } });
      console.log(name);
    }
  } finally {
    await browser.close();
    server.kill();
  }
})();

function browserLaunch() { return chromium.launch(); }
