import Image from "next/image";
import Link from "next/link";
import { SERVICES, SITE } from "@/lib/content";
import { Copyright } from "./Copyright";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";

const COLUMNS = [
  {
    title: "Servicios",
    links: SERVICES.map((s) => ({ href: `/servicios#${s.slug}`, label: s.title })),
  },
  {
    title: "CIMARA",
    links: [
      { href: "/sobre-cimara", label: "Sobre CIMARA" },
      { href: "/#metodo", label: "Método" },
      { href: "/#faq", label: "Preguntas frecuentes" },
      { href: "/contacto", label: "Contacto" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/aviso-legal", label: "Aviso legal" },
      { href: "/privacidad", label: "Privacidad" },
      { href: "/cookies", label: "Cookies" },
    ],
  },
];

const SOCIAL = [
  {
    href: SITE.linkedin,
    label: "LinkedIn",
    icon: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-1.8 3.76-1.8 4.02 0 4.88 2.5 4.88 5.85v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z",
  },
  {
    href: SITE.instagram,
    label: "Instagram",
    icon: "M12 3c-2.44 0-2.75.01-3.71.05-2.9.13-4.5 1.73-4.63 4.63C3.6 8.64 3.6 8.95 3.6 11.4v1.2c0 2.45 0 2.76.06 3.72.13 2.9 1.73 4.5 4.63 4.63.96.04 1.27.05 3.71.05s2.75-.01 3.71-.05c2.9-.13 4.5-1.73 4.63-4.63.05-.96.06-1.27.06-3.72v-1.2c0-2.45-.01-2.76-.06-3.72-.13-2.9-1.73-4.5-4.63-4.63C14.75 3.01 14.44 3 12 3Zm0 1.62c2.4 0 2.69.01 3.63.05 2.06.1 3.02 1.08 3.12 3.12.04.95.05 1.23.05 3.61v1.2c0 2.38-.01 2.66-.05 3.61-.1 2.04-1.06 3.02-3.12 3.12-.94.04-1.22.05-3.63.05s-2.69-.01-3.63-.05c-2.07-.1-3.02-1.08-3.12-3.12-.04-.95-.05-1.23-.05-3.61v-1.2c0-2.38.01-2.66.05-3.61.1-2.04 1.05-3.02 3.12-3.12.94-.04 1.23-.05 3.63-.05Zm0 3.06a4.32 4.32 0 1 0 0 8.64 4.32 4.32 0 0 0 0-8.64Zm0 7.12a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Zm4.5-8.3a1.01 1.01 0 1 0 0 2.02 1.01 1.01 0 0 0 0-2.02Z",
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap grid gap-16 py-20 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-4">
          <Image src="/brand/cimara-horizontal.svg" alt="CIMARA" width={144} height={49} />
          <p className="mt-6 max-w-[18rem] text-small text-text-2">{SITE.claim} Consultoría de IA para pymes en España.</p>
          <a href={`mailto:${SITE.email}`} className="mt-6 inline-block text-small text-mist underline-offset-4 hover:underline">
            {SITE.email}
          </a>
          <ul className="mt-6 flex gap-3">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`CIMARA en ${s.label} (se abre en una pestaña nueva)`}
                  className="grid size-11 place-items-center rounded-full text-text-2 shadow-[inset_0_0_0_1px_var(--color-line-strong)] transition-[color,box-shadow,scale] duration-300 ease-out hover:text-mist hover:shadow-[inset_0_0_0_1px_var(--color-cyan-line)] focus-visible:text-mist active:scale-95 active:duration-100"
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="size-[18px]" fill="currentColor">
                    <path d={s.icon} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2 md:first-of-type:col-start-7">
            <h2 className="label">{col.title}</h2>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-small text-text-2 transition-colors duration-200 hover:text-mist">
                    {l.label}
                  </Link>
                </li>
              ))}
              {col.title === "Legal" && (
                <li>
                  <CookieSettingsButton className="text-small text-text-2 transition-colors duration-200 hover:text-mist" />
                </li>
              )}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap flex flex-col gap-3 border-t border-line py-8 text-small text-text-3 sm:flex-row sm:items-center sm:justify-between">
        <Copyright />
      </div>
    </footer>
  );
}
