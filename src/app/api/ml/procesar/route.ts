// Endpoint manual / red de seguridad del worker de webhooks de ML (la lógica vive en
// src/lib/ml-procesar.ts). El camino normal es por evento: /api/ml/callbacknotice lo dispara al
// encolar, así que NO hace falta un poller. Si lo llamas con cron, que sea cada 6-24 h, no cada
// pocos minutos: cada llamada despierta la base (ver el comentario de ml-procesar.ts).
// Auth: header x-bot-key === BOT_API_KEY, o Authorization: Bearer <CRON_SECRET>.
import { botAutorizado } from "@/lib/bot-auth";
import { procesarColaMl } from "@/lib/ml-procesar";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

async function autorizado(req: Request) {
  if (await botAutorizado(req)) return true;
  // Vercel Cron manda Authorization: Bearer <CRON_SECRET>
  const auth = req.headers.get("authorization");
  return !!process.env.CRON_SECRET && auth === `Bearer ${process.env.CRON_SECRET}`;
}

export async function POST(req: Request) {
  if (!(await autorizado(req))) return Response.json({ ok: false, error: "no autorizado" }, { status: 401 });
  return Response.json(await procesarColaMl());
}

export async function GET(req: Request) {
  if (!(await autorizado(req))) return Response.json({ ok: false, error: "no autorizado" }, { status: 401 });
  return Response.json(await procesarColaMl());
}
