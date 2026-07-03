import { validarPublicacion } from "@/lib/mercadolibre";
import { botAutorizado } from "@/lib/bot-auth";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(req: Request) {
  if (!(await botAutorizado(req))) return Response.json({ ok: false, error: "no autorizado" }, { status: 401 });
  const modeloId = new URL(req.url).searchParams.get("modeloId")?.trim() ?? "";
  if (!modeloId) return Response.json({ ok: false, error: "falta modeloId" }, { status: 400 });
  return Response.json(await validarPublicacion(modeloId));
}
