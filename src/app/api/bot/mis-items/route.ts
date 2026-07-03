import { misItems } from "@/lib/mercadolibre";
import { botAutorizado } from "@/lib/bot-auth";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Diagnóstico: cómo están armadas las publicaciones reales del vendedor (categoría, catálogo, tipo).
export async function GET(req: Request) {
  if (!(await botAutorizado(req))) return Response.json({ ok: false, error: "no autorizado" }, { status: 401 });
  return Response.json(await misItems());
}
