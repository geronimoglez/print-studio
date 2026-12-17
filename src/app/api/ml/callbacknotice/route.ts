import { after } from "next/server";
import { prisma } from "@/lib/prisma";
import { procesarColaMl } from "@/lib/ml-procesar";

export const dynamic = "force-dynamic";
// Cubre el procesamiento que corre en after() (sincronizar órdenes puede tardar).
export const maxDuration = 120;

// Webhooks/tópicos de ML. Patrón "recibir, encolar y procesar después de responder":
// guardar, responder 200 al instante (ML exige respuesta rápida) y procesar la cola en after().
// Esto reemplaza al poller: la base solo despierta cuando llega una notificación real.
export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    await prisma.notificacion.create({
      data: {
        topic: String(body.topic ?? "desconocido"),
        resource: String(body.resource ?? ""),
        mlUserId: body.user_id != null ? String(body.user_id) : null,
        payload: JSON.stringify(body),
      },
    });
    after(async () => {
      try {
        await procesarColaMl();
      } catch (e) {
        // La notificación queda en la cola (procesado=false) y la toma la siguiente corrida.
        console.error("[ml/callbacknotice] fallo al procesar la cola:", e);
      }
    });
  } catch {
    // Respondemos 200 igual para que ML no reintente en bucle.
  }
  return new Response("ok", { status: 200 });
}

// ML hace un GET de verificación al configurar la URL.
export async function GET() {
  return new Response("ok", { status: 200 });
}
