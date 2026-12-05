// Función de Vercel: POST /api/chat (responde en streaming de texto).
import { checkAccess, parseRequest, chatText } from "../lib/chat.mjs";

const text = (status, body) =>
  new Response(body, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });

export async function POST(request) {
  if (!checkAccess(request.headers.get("x-access-code"))) return text(401, "Código de acceso incorrecto.");
  let data;
  try { data = await request.json(); } catch { return text(400, "JSON inválido."); }
  const parsed = parseRequest(data);
  if (parsed.error) return text(parsed.status, parsed.error);

  const enc = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      for await (const chunk of chatText(parsed)) controller.enqueue(enc.encode(chunk));
      controller.close();
    },
  });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache" } });
}
