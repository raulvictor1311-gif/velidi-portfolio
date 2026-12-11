/* Gera o folder (A4 três dobras) a partir de src/folder.html.
 *   node marketing/folder/render.js     (na raiz do repositório; precisa de Playwright)
 * Saída em marketing/folder/out/:
 *   folder-velidi-a4-3dobras.pdf  → para a gráfica (303 × 216 mm = A4 + 3 mm de sangria, 2 páginas: externo e interno)
 *   previa-externo.png / previa-interno.png → conferência na tela, já sem a sangria */
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.join(__dirname, "out");
const PORT = 5613;
const MM = 96 / 25.4;   // px por mm em 96 dpi
// node render.js modelo2  → usa src/folder-modelo2.html e grava com sufixo -modelo2
const VAR = process.argv[2] ? `-${process.argv[2]}` : "";
// node render.js modelo2 casa → versão para impressora de casa: sem fundos pretos, A4 exato sem sangria
const CASA = process.argv[3] === "casa";
const SUF = VAR + (CASA ? "-casa" : "");

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: ROOT, stdio: "ignore" });
  await new Promise((r) => setTimeout(r, 900));
  const browser = await browserLaunch();
  try {
    const url = `http://localhost:${PORT}/marketing/folder/src/folder${VAR}.html${CASA ? "?casa" : ""}`;
    // PDF vetorial para impressão
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    await page.pdf({ path: path.join(OUT, `folder-velidi-a4-3dobras${SUF}.pdf`), width: CASA ? "297mm" : "303mm", height: CASA ? "210mm" : "216mm", printBackground: true, preferCSSPageSize: true });
    console.log("pdf ok");
    // prévias em alta resolução, recortadas no tamanho final (sem sangria)
    const shot = await browser.newPage({ viewport: { width: Math.round(303 * MM), height: Math.round(216 * MM) }, deviceScaleFactor: 3 });
    await shot.goto(url, { waitUntil: "networkidle" });
    await shot.evaluate(() => document.fonts.ready);
    await shot.waitForTimeout(500);
    const sheets = await shot.$$(".sheet");
    for (const [i, name] of ["previa-externo", "previa-interno"].entries()) {
      const box = await sheets[i].boundingBox();
      await shot.screenshot({ path: path.join(OUT, `${name}${SUF}.png`), fullPage: true, clip: { x: box.x + (CASA ? 0 : 3 * MM), y: box.y + (CASA ? 0 : 3 * MM), width: 297 * MM, height: 210 * MM } });
      console.log(name);
    }
  } finally {
    await browser.close();
    server.kill();
  }
})();

function browserLaunch() { return chromium.launch(); }
