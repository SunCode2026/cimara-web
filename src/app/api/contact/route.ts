import { validateContact, type ContactData } from "@/lib/contact";

const MAX_BYTES = 16_000; // el formulario completo ocupa muy por debajo

export async function POST(request: Request) {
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

  // ponytail: sin proveedor de email todavía; conectar Resend (u otro) aquí cuando haya buzón y dominio verificados.
  // Sin datos personales en los logs (RGPD).
  console.info("[contacto] solicitud válida recibida");
  return Response.json({ ok: true });
}
