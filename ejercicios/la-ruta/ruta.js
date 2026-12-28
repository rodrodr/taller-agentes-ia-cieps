const $ = i => document.getElementById(i);
$('ejemplo').append(...[['tarea', 'Tarea'], ...CAMPOS].map(([c, r]) => {
  const d = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd');
  t.textContent = r; v.textContent = RESERVA[0][c]; d.append(t, v); return d;
}));
const elegida = Guardado.leer('elegida', null), clave = elegida && (elegida.reserva ? 'r' : 'p') + elegida.i;
$('tarea').textContent = elegida ? elegida.tarea : 'Todavía no has elegido una tarea.';
$('de-reserva').hidden = !(elegida && elegida.reserva);
/* Una ficha por tarea: si vuelve a elegir, no pierde lo escrito. */
const fichas = Guardado.leer('ficha', {});
const ficha = (clave && fichas[clave]) || (elegida && elegida.reserva ? { ...RESERVA[elegida.i] } : {});
if (elegida) ficha.tarea = elegida.tarea;
CAMPOS.forEach(([c]) => {
  $(c).value = ficha[c] || ''; $(c).disabled = !elegida;
  $(c).addEventListener('input', () => { ficha[c] = $(c).value; fichas[clave] = ficha; Guardado.poner('ficha', fichas); $('mensaje').textContent = ''; });
});
$('nombre').addEventListener('change', () => { $('nombre').value = nombreSkill($('nombre').value); $('nombre').dispatchEvent(new Event('input')); });
$('descargar').addEventListener('click', () => {
  if (!elegida) { $('mensaje').textContent = 'Elige antes una tarea en «Tus usos».'; return; }
  const limpia = { tarea: ficha.tarea };
  CAMPOS.forEach(([c]) => limpia[c] = (ficha[c] || '').trim().replace(/\s+/g, ' '));
  limpia.nombre = nombreSkill(limpia.nombre);
  const faltan = CAMPOS.filter(([c]) => !limpia[c]);
  if (faltan.length) { $('mensaje').textContent = 'Falta completar: ' + faltan.map(x => x[1]).join(', ') + '.'; return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([textoFicha(limpia)], { type: 'text/plain;charset=utf-8' }));
  a.download = 'ficha.txt'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  $('mensaje').textContent = 'Ficha descargada: ficha.txt. Está en tu carpeta de descargas.';
});
