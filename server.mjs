// Servidor local para probar en tu Mac: `npm start` → http://localhost:3000
// En Vercel no se usa: allí corren public/ y api/chat.mjs.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MODEL, EFFORT, checkAccess, parseRequest, chatText } from "./lib/chat.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(here, "public");
const PORT = Number(process.env.PORT || 3000);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml" };

function send(res, status, text) {
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(text);
}

async function handleChat(req, res) {
  if (!checkAccess(req.headers["x-access-code"])) return send(res, 401, "Código de acceso incorrecto.");
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 50_000) return send(res, 413, "Mensaje demasiado largo.");
  }
  let data;
  try { data = JSON.parse(body); } catch { return send(res, 400, "JSON inválido."); }
  const parsed = parseRequest(data);
  if (parsed.error) return send(res, parsed.status, parsed.error);

  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache" });
  for await (const chunk of chatText(parsed)) res.write(chunk);
  res.end();
}

function serveStatic(req, res) {
  const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = path.join(publicDir, urlPath === "/" ? "index.html" : urlPath);
  if (!file.startsWith(publicDir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return send(res, 404, "No encontrado");
  res.writeHead(200, { "Content-Type": (TYPES[path.extname(file)] || "application/octet-stream") + "; charset=utf-8" });
  fs.createReadStream(file).pipe(res);
}

http
  .createServer((req, res) => {
    if (req.method === "POST" && req.url === "/api/chat") return handleChat(req, res);
    if (req.method === "GET") return serveStatic(req, res);
    send(res, 405, "Método no permitido");
  })
  .listen(PORT, () => console.log(`Logré listo en http://localhost:${PORT} (modelo ${MODEL}, effort ${EFFORT})`));
