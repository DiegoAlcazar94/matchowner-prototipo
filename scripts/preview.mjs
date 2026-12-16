// Sirve `out/` en local con las cabeceras de firebase.json, para probar y medir
// la versión de producción sin desplegarla. Uso: npm run build && npm run preview
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { createGzip } from "node:zlib";

const port = Number(process.env.PORT ?? 4173);
const root = resolve("out");
const { headers } = JSON.parse(readFileSync("firebase.json", "utf8")).hosting;
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

createServer((req, res) => {
  let path;
  try {
    path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }

  let file = resolve(root, `.${path}`);
  const inside = file === root || file.startsWith(root + sep);
  if (inside && existsSync(file) && statSync(file).isDirectory()) {
    file = resolve(file, "index.html");
  }
  const found = inside && existsSync(file);
  if (!found) file = resolve(root, "404.html");

  for (const rule of headers) {
    if (rule.source === "**" || path.startsWith(rule.source.replace("**", ""))) {
      for (const { key, value } of rule.headers) res.setHeader(key, value);
    }
  }

  const extension = extname(file);
  res.setHeader("Content-Type", types[extension] ?? "application/octet-stream");
  const gzip =
    extension !== ".woff2" && /\bgzip\b/.test(req.headers["accept-encoding"] ?? "");
  if (gzip) res.setHeader("Content-Encoding", "gzip");
  res.writeHead(found ? 200 : 404);

  const stream = createReadStream(file);
  (gzip ? stream.pipe(createGzip()) : stream).pipe(res);
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`));
