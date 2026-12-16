// Se ejecuta solo tras `npm run build` (postbuild): si una página generada
// contiene un campo sin rellenar o una nota interna, la build falla.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { findPlaceholders } from "./placeholders.mjs";

const root = process.argv[2] ?? "out";
const pages = readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".html"));
let failed = pages.length === 0;
if (failed) console.error(`No hay páginas HTML en ${root}`);

for (const page of pages) {
  for (const match of findPlaceholders(readFileSync(join(root, page), "utf8"))) {
    failed = true;
    console.error(`✗ ${page}: "${match}"`);
  }
}

if (failed) process.exit(1);
console.log(`✓ ${pages.length} páginas sin campos pendientes`);
