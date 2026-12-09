import { validateContact, type ContactData } from "@/lib/contact";
import { sendContact } from "@/lib/mail";

const MAX_BYTES = 16_000; // el formulario completo ocupa muy por debajo

// Límite de envíos por IP: 5 cada 10 minutos.
// ponytail: memoria de cada instancia de Vercel, frena abusos simples pero no un ataque repartido;
// pasar a Vercel Firewall (regla de rate limit) o a un almacén compartido si llega spam real.
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear(); // que la memoria no crezca sin límite
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (tooMany(ip)) {
    return Response.json({ error: "Demasiados envíos. Inténtalo de nuevo en unos minutos." }, { status: 429, headers: { "Retry-After": "600" } });
  }

  // Solo desde nuestra propia web: corta envíos de otros sitios (CSRF) y bots básicos.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host || origin.replace(/^https?:\/\//, "") !== host) {
    return Response.json({ error: "Origen no permitido." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Solicitud no válida." }, { status: 415 });
  }

  let data: Partial<ContactData>;
  try {
    const body = await request.text();
    if (body.length > MAX_BYTES) return Response.json({ error: "Solicitud demasiado grande." }, { status: 413 });
    data = JSON.parse(body);
    if (!data || typeof data !== "object") throw new Error();
  } catch {
    return Response.json({ error: "Solicitud no válida." }, { status: 400 });
  }

  // Bot: respondemos como si todo fuera bien y no hacemos nada.
  if (data.website) return Response.json({ ok: true });

  const errors = validateContact(data);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  // Sin SMTP configurado (desarrollo local): no se envía nada, pero el formulario se puede probar.
  if (!process.env.SMTP_PASSWORD) {
    if (process.env.VERCEL_ENV === "production") {
      console.error("[contacto] falta SMTP_PASSWORD: la solicitud no se ha enviado");
      return Response.json({ error: "No se ha podido enviar." }, { status: 500 });
    }
    console.info("[contacto] solicitud válida (sin SMTP: no se envía)");
    return Response.json({ ok: true });
  }

  try {
    await sendContact(data as ContactData);
  } catch (err) {
    // Sin datos personales en los logs (RGPD): solo el motivo técnico.
    console.error("[contacto] fallo al enviar:", (err as Error).message);
    return Response.json({ error: "No se ha podido enviar." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
