'use strict';
// escudo-artex — Copyright 2026 Escudo Artex — PolyForm Noncommercial 1.0.0 (uso comercial: ver COMERCIAL.md)
// EL ESCUDO PARA UN SITIO WEB, sin servidor propio. Capa que no sabe nada de Cloudflare ni de Node: recibe una
// petición ya traducida ({ ip, ruta, headers }) y devuelve qué hacer. Cada plataforma (adaptadores/<plataforma>/)
// solo traduce. Así el motor y las plataformas no dependen unos de otros.
//
// Decide, en este orden:
//   1. la carpeta del propio escudo no se sirve (404, como cualquier ruta que no existe);
//   2. robots.txt: el señuelo + el pedido a los rastreadores de entrenamiento de no entrar;
//   3. copiador de sitios → laberinto; rastreador de entrenamiento que desobedeció robots.txt → laberinto;
//   4. el centinela (escáneres tipo ARTEX, trampas, ráfagas) → laberinto;
//   5. ruta protegida sin pase firmado → laberinto;
//   6. todo lo demás pasa al sitio real, con el enlace trampa invisible dentro del HTML.

const { fijarPack } = require('../lib/config');
const { nuevoCentinela, normalizar, RUTAS_SONDA } = require('../lib/centinela');
const { verificarPase, paseDe, protegida } = require('../lib/pase');
const { pagina, esRutaDeLaberinto } = require('../lib/laberinto');
const { rutasTrampa, enlaceTrampa, robotsTxt } = require('../lib/trampa');
const { tipoClonador, robotsClonadores } = require('../lib/clonadores');
const { tocaAlguna } = require('../lib/rutas');

const ARCHIVO = /\.(css|js|mjs|json|woff2?|ttf|otf|svg|png|jpe?g|gif|webp|avif|ico|mp4|webm|mp3|m4a|vtt|txt|map)$/i;
const lista = (v) => (Array.isArray(v) ? v : String(v || '').split(',')).map((s) => String(s).trim()).filter(Boolean);

// opciones: { secreto, protegidas, carpetaPropia, demora }
function crearEscudoWeb({ secreto, protegidas = [], carpetaPropia = '/_escudo', demora = true } = {}) {
  if (secreto) fijarPack({ secreto: String(secreto) });
  const PROT = lista(protegidas);
  const propia = normalizar(carpetaPropia);
  let verificadoAhora = null; // la plataforma dice, por petición, si el buscador está verificado
  const centinela = nuevoCentinela({ rutasTrampa: rutasTrampa(), buscadorVerificado: () => verificadoAhora });

  const tarpit = () => (demora ? 400 + Math.floor(Math.random() * 900) : 0); // 0.4–1.3 s por página falsa
  const laberinto = (ruta, motivo) => {
    const esDelEspejo = ruta === '/' || ruta === '/index.html' || esRutaDeLaberinto(ruta);
    return { accion: 'responder', motivo, estado: esDelEspejo ? 200 : 404,
      tipo: esDelEspejo ? 'text/html; charset=utf-8' : 'text/plain; charset=utf-8',
      cuerpo: esDelEspejo ? pagina(ruta) : 'no existe', demoraMs: esDelEspejo ? tarpit() : 0 };
  };

  // entrada: { ip, ruta (con query), headers (claves en minúscula), buscadorVerificado: true|false|null }
  function decidir(entrada) {
    const e = entrada || {};
    const h = e.headers || {};
    const ua = String(h['user-agent'] || '');
    const rutaCruda = String(e.ruta || '/');
    const ruta = rutaCruda.split(/[?#]/)[0] || '/';
    const n = normalizar(rutaCruda);

    if (tocaAlguna(rutaCruda, [propia])) return { accion: 'responder', motivo: 'carpeta del escudo', estado: 404, tipo: 'text/plain; charset=utf-8', cuerpo: 'no existe', demoraMs: 0 };
    if (n === '/robots.txt') return { accion: 'responder', motivo: 'robots', estado: 200, tipo: 'text/plain; charset=utf-8', cuerpo: robotsTxt() + '\n' + robotsClonadores(), demoraMs: 0 };

    const clon = tipoClonador(ua);
    if (clon === 'copiador') return laberinto(ruta, 'copiador de sitios');
    if (clon === 'entrenamiento') return laberinto(ruta, 'rastreador de entrenamiento que desobedeció robots.txt');

    verificadoAhora = e.buscadorVerificado === true ? true : e.buscadorVerificado === false ? false : null;
    // Los archivos de la página (fuentes, scripts, imágenes, videos) no cuentan como «rutas distintas»: una
    // página real pide 20 o más en un segundo y eso no es un escáner (bug real, 2026-12-02: el escudo bloqueó
    // a una visitante normal del portafolio). Siguen contando la huella de ataque, las sondas y las trampas.
    // …salvo que el «archivo» sea una sonda (/config.json, /.env.js, /.git/x.js): esas sí cuentan (equipo rojo M3).
    const esSonda = RUTAS_SONDA.some((p) => n === p || n.startsWith(p + '/')) || /(^|\/)\./.test(n);
    const rutaEval = ARCHIVO.test(n) && !esSonda ? '/_archivo-de-pagina' : rutaCruda;
    const v = centinela.evaluar({ ip: e.ip, ruta: rutaEval, userAgent: ua, secFetchSite: h['sec-fetch-site'], secFetchDest: h['sec-fetch-dest'] });
    verificadoAhora = null;
    if (v.enemigo) return laberinto(ruta, v.razon);

    if (tocaAlguna(rutaCruda, PROT) && !verificarPase(paseDe(h))) return { ...laberinto('/', 'ruta protegida sin pase'), estado: 200 };

    return { accion: 'pasar', motivo: 'visitante normal' };
  }

  // Mete el enlace trampa invisible justo antes de </body> (una persona nunca lo ve ni lo enfoca).
  function inyectarTrampa(html) {
    const s = String(html);
    const i = s.toLowerCase().lastIndexOf('</body>');
    return i < 0 ? s + enlaceTrampa() : s.slice(0, i) + enlaceTrampa() + s.slice(i);
  }

  return { decidir, inyectarTrampa };
}

module.exports = { crearEscudoWeb };
