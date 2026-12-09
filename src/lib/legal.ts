import { SITE } from "./content";

/**
 * Datos del titular para los textos legales. PENDIENTE: el cliente debe confirmarlos todos.
 * Mientras valgan null, las páginas legales muestran un marcador visible en su lugar.
 */
export const COMPANY: Record<"legalName" | "taxId" | "address" | "registry" | "email" | "hosting", string | null> = {
  legalName: null, // Razón social
  taxId: null, // NIF / CIF
  address: null, // Domicilio social completo
  registry: null, // Datos de inscripción en el Registro Mercantil (si es sociedad)
  email: SITE.email, // Email de contacto para asuntos legales y de privacidad
  hosting: "Vercel Inc. (alojamiento de la web) y Hostinger International Ltd. (dominio y correo electrónico)", // Proveedores de alojamiento y email
};

export const LEGAL_UPDATED = "23 de octubre de 2026";
