# CIMARA · web

Next.js 16 + TypeScript + Tailwind. Web estática con una sola ruta de servidor (`/api/contact`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # comprobación antes de publicar
```

## Publicar en Vercel con cimara.es

1. **Proyecto:** en vercel.com → *Add New → Project* → importa `SunCode2026/cimara-web`. No hace falta configurar nada: detecta Next.js. Cada fusión en `main` se publica sola; cada pull request tiene su vista previa (que no se indexa en Google).
2. **Dominio:** *Settings → Domains* → añade `cimara.es` y `www.cimara.es`. Marca `www.cimara.es` como principal y que `cimara.es` redirija a él (la web declara `www` como dirección oficial en `src/lib/content.ts`).
3. **DNS** (en el panel de tu registrador; usa los valores exactos que muestre Vercel si difieren):

   | Tipo  | Nombre | Valor                  |
   |-------|--------|------------------------|
   | A     | @      | `76.76.21.21`          |
   | CNAME | www    | `cname.vercel-dns.com` |

   Borra antes cualquier otro registro A o CNAME de `@` y `www` (los del aparcamiento del registrador). El HTTPS lo emite Vercel solo cuando el DNS se propaga (de minutos a unas horas).

## Formulario de contacto

Cada solicitud llega a `contacto@cimara.es` por el SMTP de Hostinger (`src/lib/mail.ts`), con el visitante como «Responder a».

En Vercel → *Settings → Environment Variables*, añade para **Production**:

| Nombre          | Valor                                        |
|-----------------|----------------------------------------------|
| `SMTP_PASSWORD` | la contraseña del buzón `contacto@cimara.es` |

Después, *Deployments → Redeploy*. Sin esa variable, en producción el formulario muestra error en vez de perder la solicitud; en local se puede probar sin enviar nada.

## Indexar en Google

1. **Search Console** (search.google.com/search-console) → *Añadir propiedad* → **Dominio** → `cimara.es`.
2. Google te da un registro **TXT**: añádelo en el DNS del registrador y pulsa *Verificar*. Así no hace falta tocar el código.
3. *Sitemaps* → envía `https://www.cimara.es/sitemap.xml`.
4. *Inspección de URLs* → pega `https://www.cimara.es/` → *Solicitar indexación*. Repite con `/servicios`, `/sobre-cimara` y `/contacto`.
5. Opcional: lo mismo en Bing Webmaster Tools (puede importar la propiedad desde Search Console).

Google tarda de unos días a un par de semanas en mostrar la web. Por la marca («CIMARA») suele aparecer antes que por búsquedas genéricas.

## Seguridad

- Cabeceras en `next.config.ts`: CSP, HSTS, `X-Frame-Options`, `nosniff`, `Referrer-Policy` y `Permissions-Policy`.
- `/api/contact`: solo acepta JSON de la propia web, con tamaño acotado, validación de tipos, una trampa para bots y un máximo de 5 envíos por IP cada 10 minutos.
- `/.well-known/security.txt` con el contacto para avisos de seguridad (renovar la fecha `Expires` antes de que caduque).
- Comprueba la nota en securityheaders.com y ssllabs.com/ssltest una vez publicada.

## Pendiente antes de publicar

- Datos de la empresa en `src/lib/legal.ts` (marcados PENDIENTE).
- Cifras de Resultados en `src/lib/content.ts`: sustituir por datos reales.
