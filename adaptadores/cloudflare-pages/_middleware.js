// escudo-artex — Copyright 2026 Escudo Artex — PolyForm Noncommercial 1.0.0 (uso comercial: ver COMERCIAL.md)
// Cloudflare Pages: corre ANTES de cada archivo del sitio. Solo traduce la petición para adaptadores/web.js.
// Necesita: compatibility_flags = ["nodejs_compat"] y el secreto ESCUDO_SECRETO (Settings → Variables, tipo Secret).
// Opcional: ESCUDO_PROTEGIDAS="/privado,/borradores" (solo con pase: node bin/escudo.js pase <nombre>).
import web from '../_escudo/adaptadores/web.js';

let escudo = null;
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

export async function onRequest(context) {
  const { request, env, next } = context;
  if (!escudo) escudo = web.crearEscudoWeb({ secreto: env.ESCUDO_SECRETO, protegidas: env.ESCUDO_PROTEGIDAS, demora: env.ESCUDO_DEMORA !== '0' });
  const url = new URL(request.url);
  const headers = {};
  for (const [k, v] of request.headers) headers[k.toLowerCase()] = v;
  // Cloudflare pone la IP real del visitante; no se puede inventar desde fuera.
  const ip = request.headers.get('cf-connecting-ip') || '';
  // Cloudflare marca los bots verificados (Google, Bing…); sin esa marca no se sabe (null), nunca "mintió".
  const verificado = request.cf && request.cf.verifiedBotCategory ? true : null;

  const d = escudo.decidir({ ip, ruta: url.pathname + url.search, headers, buscadorVerificado: verificado });
  if (d.accion === 'responder') {
    if (d.demoraMs) await dormir(d.demoraMs);
    return new Response(d.cuerpo, { status: d.estado, headers: {
      'content-type': d.tipo, 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' } });
  }
  const res = await next();
  // Sin cuerpo (304 al revalidar la caché, 204, HEAD): se devuelve tal cual. Crear una respuesta 304 con cuerpo
  // lanzaba un error y el visitante veía un 500 (equipo rojo M5).
  if (res.body === null || [101, 204, 205, 304].includes(res.status) || request.method === 'HEAD') return res;
  if (!String(res.headers.get('content-type') || '').includes('text/html')) return res;
  const html = escudo.inyectarTrampa(await res.text());
  const h = new Headers(res.headers);
  h.delete('content-length');
  return new Response(html, { status: res.status, statusText: res.statusText, headers: h });
}
