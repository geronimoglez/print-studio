// Refresca el estado de salud (active/paused/forbidden/closed) de todos los anuncios publicados
// desde la API de ML y lo guarda en cada modelo. Alimenta el panel /salud. Auth: x-bot-key.
import { sincronizarEstatusMl } from "@/lib/mercadolibre";
import { botAutorizado } from "@/lib/bot-auth";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

export async function POST(req: Request) {
  if (!(await botAutorizado(req))) return Response.json({ ok: false, error: "no autorizado" }, { status: 401 });
  return Response.json(await sincronizarEstatusMl());
}
export async function GET(req: Request) {
  if (!(await botAutorizado(req))) return Response.json({ ok: false, error: "no autorizado" }, { status: 401 });
  return Response.json(await sincronizarEstatusMl());
}
