/* Datos y funciones comunes de «Tus usos» y «La ruta». Lo que se escribe se guarda solo en este navegador. */
const CAMPOS = [
  ['nombre', 'Nombre'], ['recibe', 'Qué recibe'], ['consulta', 'Qué consulta'], ['entrega', 'Qué entrega'],
  ['regla1', 'Regla 1'], ['regla2', 'Regla 2'], ['regla3', 'Regla 3'],
  ['noUsa', 'Qué datos no usa'], ['compruebo', 'Cómo lo compruebo']
];
const RESERVA = [
  { tarea: 'Responder solicitudes ciudadanas', nombre: 'responder-solicitudes',
    recibe: 'El texto de una solicitud.', consulta: 'El archivo informacion.txt, con los trámites, los plazos y los responsables de la oficina.', entrega: 'Una carta en Word, de una página.',
    regla1: 'Saluda por el nombre.', regla2: 'Responde a cada pregunta de la solicitud.', regla3: 'Si falta un dato, escribe «No consta».',
    noUsa: 'Cédula, teléfono y dirección.', compruebo: 'Cada pregunta de la solicitud tiene su respuesta en la carta.' },
  { tarea: 'Comparar dos versiones de un reglamento', nombre: 'comparar-reglamentos',
    recibe: 'Dos versiones de un reglamento, en Word o en texto.', consulta: 'Ningún otro archivo.', entrega: 'Una tabla en Word con tres columnas: artículo, antes y ahora.',
    regla1: 'Copia el texto exacto de cada versión.', regla2: 'Incluye solo los artículos que cambian.', regla3: 'Si un artículo es nuevo, escribe «Nuevo». Si desaparece, escribe «Eliminado».',
    noUsa: 'Nombres y firmas de personas.', compruebo: 'Busco tres cambios de la tabla en las dos versiones.' },
  { tarea: 'Resumir una norma', nombre: 'resumir-norma',
    recibe: 'El texto completo de una norma, en PDF o en texto.', consulta: 'Ningún otro archivo.', entrega: 'Un resumen en Word, de una página.',
    regla1: 'Explica qué cambia, a quién afecta y desde cuándo.', regla2: 'Pon el número del artículo después de cada frase.', regla3: 'Si la norma no dice algo, escribe «No consta».',
    noUsa: 'Datos de personas que aparezcan en la norma.', compruebo: 'Busco en la norma el artículo de cada frase.' }
];
function textoFicha(f) {
  return ['FICHA DE LA SKILL', '', 'Tarea: ' + f.tarea, ''].concat(CAMPOS.map(([c, r]) => r + ': ' + f[c])).join('\r\n') + '\r\n';
}
function nombreSkill(t) {
  return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
}
const Guardado = {
  leer(c, d) { try { return JSON.parse(localStorage.getItem('taller-' + c)) || d; } catch { return d; } },
  poner(c, v) { try { localStorage.setItem('taller-' + c, JSON.stringify(v)); } catch {} },
  borrar() { try { ['usos', 'elegida', 'ficha', 'nombre', 'validacion', 'plan'].forEach(c => localStorage.removeItem('taller-' + c)); } catch {} }
};
if (typeof module !== 'undefined') module.exports = { RESERVA, textoFicha, nombreSkill };
