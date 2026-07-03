import { buscarCatalogo } from "@/lib/mercadolibre";
import { botAutorizado } from "@/lib/bot-auth";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Diagnóstico: ¿el catálogo de ML tiene productos que empaten? GET /api/bot/catalogo?q=...
export async function GET(req: Request) {
  if (!(await botAutorizado(req))) return Response.json({ ok: false, error: "no autorizado" }, { status: 401 });
  const q = new URL(req.url).searchParams.get("q")?.trim() ?? "";
  if (!q) return Response.json({ ok: false, error: "falta q" }, { status: 400 });
  return Response.json(await buscarCatalogo(q));
}
