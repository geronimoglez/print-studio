import { actualizarPublicacion } from "@/lib/mercadolibre";
import { botAutorizado } from "@/lib/bot-auth";

export const dynamic = "force-dynamic";

// Endpoint para Hermes/openclaw: actualizar precio/stock o pausar una publicación.
export async function POST(req: Request) {
  if (!(await botAutorizado(req))) return Response.json({ ok: false, error: "no autorizado" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { modeloId?: string; pausar?: boolean; activar?: boolean };
  if (!body.modeloId) return Response.json({ ok: false, error: "falta modeloId" }, { status: 400 });
  const r = await actualizarPublicacion(body.modeloId, { pausar: body.pausar, activar: body.activar });
  return Response.json(r, { status: r.ok ? 200 : 400 });
}
