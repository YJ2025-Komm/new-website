import puppeteer from "puppeteer";
import express from "express";
import { mkdirSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { createServer } from "http";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distPath = resolve(__dirname, "../dist");
const PORT = 5173;

// "/" MUST be last — rendering it first overwrites dist/index.html with home page
// schemas (faq-schema, org-schema, etc.) which then bleed into all subsequent renders
// since they use index.html as their starting base.
const routes = [
  "/geo-guide",
  "/pricing",
  "/features",
  "/features/ai-models-tracked",
  "/features/ai-competitor-benchmarking",
  "/features/prompt-intelligence",
  "/features/ai-recommendations",
  "/features/content-hub",
  "/features/geo-agent",
  "/features/country-specific-ai-tracking",
  "/free-geo-tools/brand-visibility",
  "/free-geo-tools/geo-audit",
  "/free-geo-tools/visibility-score",
  "/ai-content-guide",
  "/geo-glossary",
  "/team",
  "/recognition",
  "/help",
  "/changelog",
  "/changelog/june-2026-product-update",
  "/changelog/july-2026-product-update",
  "/changelog/august-2026-product-update",
  "/changelog/september-2026-product-update",
  "/changelog/october-2026-product-update",
  "/changelog/november-2026-product-update",
  "/changelog/december-2026-product-update",
  "/alternatives",
  "/alternatives/otterly-ai",
  "/alternatives/rankshift",
  "/alternatives/peec-ai",
  "/alternatives/profound",
  "/alternatives/scrunch-ai",
  "/privacy",
  "/terms",
  "/",
];

const app = express();
app.use(express.static(distPath));
app.get("*", (_req, res) => res.sendFile(resolve(distPath, "index.html")));
const server = createServer(app);

await new Promise((resolve) => server.listen(PORT, resolve));
console.log(`[prerender] static server on port ${PORT}`);

const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox", "--disable-setuid-sandbox"] });

for (const route of routes) {
  const page = await browser.newPage();
  await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: "networkidle2", timeout: 30000 });
  await new Promise((r) => setTimeout(r, 2000));

  const html = await page.content();
  await page.close();

  if (route === "/") {
    writeFileSync(resolve(distPath, "index.html"), html, "utf-8");
  } else {
    const parts = route.replace(/^\//, "").split("/");
    const fileName = parts.pop() + ".html";
    const outDir = resolve(distPath, ...parts);
    mkdirSync(outDir, { recursive: true });
    writeFileSync(resolve(outDir, fileName), html, "utf-8");
  }
  console.log(`[prerender] ${route}`);
}

await browser.close();
server.close();
console.log("[prerender] done");
