import nodemailer from "nodemailer";
import { SITE } from "./content";
import type { ContactData } from "./contact";

/**
 * Envía la solicitud al buzón de CIMARA por el SMTP de Hostinger, con el propio buzón como remitente.
 * La contraseña vive solo en la variable de entorno SMTP_PASSWORD (Vercel → Settings → Environment Variables).
 */
const port = Number(process.env.SMTP_PORT ?? 465);
const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST ?? "smtp.hostinger.com",
  port,
  secure: port === 465,
  auth: process.env.SMTP_PASSWORD ? { user: process.env.SMTP_USER ?? SITE.email, pass: process.env.SMTP_PASSWORD } : undefined,
});

/** Una línea sin saltos: nada de lo que escribe el visitante puede colarse como cabecera del correo. */
const line = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function sendContact(d: ContactData) {
  const from = process.env.SMTP_USER ?? SITE.email;
  await transport.sendMail({
    from: { name: "Web CIMARA", address: from },
    to: SITE.email,
    replyTo: { name: line(d.name), address: line(d.email) },
    subject: `Nueva solicitud: ${line(d.company)}`,
    // Texto plano: el contenido del visitante nunca se interpreta como HTML.
    text: [
      `Nombre: ${line(d.name)}`,
      `Empresa: ${line(d.company)}`,
      `Email: ${line(d.email)}`,
      `Tamaño: ${line(d.size)}`,
      "",
      "Mensaje:",
      d.message.trim(),
      "",
      "—",
      "Enviado desde el formulario de cimara.es. Responde a este correo para contestar directamente.",
    ].join("\n"),
  });
}
