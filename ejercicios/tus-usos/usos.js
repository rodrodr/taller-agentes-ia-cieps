const $ = i => document.getElementById(i);
const PREGUNTAS = ['¿La haces al menos una vez al mes?', '¿El resultado tiene siempre el mismo formato?', '¿Puedes comprobar si está bien?'];
const usos = Guardado.leer('usos', Array.from({ length: 5 }, () => ({ texto: '', r: [null, null, null] })));
let elegida = Guardado.leer('elegida', null); // { tarea, reserva: true | false, i }
const el = (t, p = {}, ...h) => { const e = Object.assign(document.createElement(t), p); e.append(...h); return e; };
const sirve = u => u.texto.trim() && u.r.every(x => x === true);
const guardar = () => { Guardado.poner('usos', usos); Guardado.poner('elegida', elegida); };

usos.forEach((u, i) => {
  const c = el('input', { type: 'text', id: 'tarea-' + i, value: u.texto, maxLength: 90, autocomplete: 'off' });
  c.addEventListener('input', () => {
    u.texto = c.value; if (!u.texto.trim()) u.r = [null, null, null];
    if (elegida && !elegida.reserva && elegida.i === i) elegida.tarea = u.texto.trim();
    pintarPreguntas(); pintarEleccion(); guardar();
  });
  $('cinco').append(el('div', { className: 'campo' }, el('label', { htmlFor: c.id, textContent: 'Tarea ' + (i + 1) }), c));
});

function resultado(u, p) {
  const listo = u.r.every(x => x !== null);
  p.className = 'sirve' + (sirve(u) ? ' si' : '');
  p.textContent = !listo ? '' : sirve(u) ? 'Sirve para una skill.' : 'No la elijas hoy.';
}
function pintarPreguntas() {
  const hay = usos.some(u => u.texto.trim()); $('sin-tareas').hidden = hay;
  $('preguntas').replaceChildren(...usos.flatMap((u, i) => {
    if (!u.texto.trim()) return [];
    const p = el('p'); p.setAttribute('role', 'status'); resultado(u, p);
    return [el('li', {}, el('h3', { textContent: u.texto.trim() }), ...PREGUNTAS.map((q, k) =>
      el('fieldset', {}, el('legend', { textContent: q }), ...[['Sí', true], ['No', false]].map(([t, v]) => {
        const r = el('input', { type: 'radio', name: `p-${i}-${k}`, checked: u.r[k] === v });
        r.addEventListener('change', () => { u.r[k] = v; resultado(u, p); pintarEleccion(); guardar(); });
        return el('label', { className: 'opcion' }, r, t);
      }))), p)];
  }));
}
function opcion(tarea, reserva, i) {
  const r = el('input', { type: 'radio', name: 'elegida', checked: !!elegida && elegida.reserva === reserva && elegida.i === i });
  r.addEventListener('change', () => { elegida = { tarea, reserva, i }; $('mensaje').textContent = ''; estado(); guardar(); });
  return el('label', { className: 'opcion' }, r, el('span', { textContent: tarea }));
}
const estado = () => $('seguir').setAttribute('aria-disabled', String(!elegida));
function pintarEleccion() {
  if (elegida && !elegida.reserva && !sirve(usos[elegida.i])) elegida = null;
  $('propias').replaceChildren(...usos.flatMap((u, i) => sirve(u) ? [opcion(u.texto.trim(), false, i)] : []));
  $('reserva').replaceChildren(...RESERVA.map((f, i) => opcion(f.tarea, true, i)));
  estado();
}
$('seguir').addEventListener('click', e => { if (!elegida) { e.preventDefault(); $('mensaje').textContent = 'Elige antes una tarea.'; } });
$('borrar').addEventListener('click', () => { if (confirm('¿Borrar todas tus respuestas de «Tus usos» y «La ruta»?')) { Guardado.borrar(); location.reload(); } });
pintarPreguntas(); pintarEleccion();
