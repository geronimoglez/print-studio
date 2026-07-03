import { sincronizarOrdenes } from "@/lib/mercadolibre";
import { botAutorizado } from "@/lib/bot-auth";

export const dynamic = "force-dynamic";

// Dispara la sincronización de órdenes de ML → ventas + pedidos (para el tablero/forecast).
// Útil para Hermes (cron) o disparo manual. Protegido con BOT_API_KEY.
export async function POST(req: Request) {
  if (!(await botAutorizado(req))) return Response.json({ ok: false, error: "no autorizado" }, { status: 401 });
  const r = await sincronizarOrdenes();
  return Response.json(r, { status: r.ok ? 200 : 400 });
}
