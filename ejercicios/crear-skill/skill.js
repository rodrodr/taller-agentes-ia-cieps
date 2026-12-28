/* Pone el nombre de la skill en los encargos, copia los encargos y guarda las respuestas en este navegador. */
(function () {
  const $ = i => document.getElementById(i), nombre = $('nombre');
  const elegida = Guardado.leer('elegida', null), fichas = Guardado.leer('ficha', {});
  const f = elegida && (fichas[(elegida.reserva ? 'r' : 'p') + elegida.i] || (elegida.reserva ? RESERVA[elegida.i] : null));
  nombre.value = Guardado.leer('nombre', '') || nombreSkill((f && f.nombre) || '');
  const poner = () => document.querySelectorAll('[data-nombre]').forEach(e => e.textContent = nombreSkill(nombre.value) || 'NOMBRE');
  nombre.addEventListener('input', () => { poner(); Guardado.poner('nombre', nombreSkill(nombre.value)); });
  nombre.addEventListener('change', () => nombre.value = nombreSkill(nombre.value));
  poner();
  const avisa = (b, t) => b.parentElement.querySelector('[role=status]').textContent = t;
  document.querySelectorAll('[data-copia]').forEach(b => b.addEventListener('click', async () => {
    const e = $(b.dataset.copia);
    if (e.querySelector('[data-nombre]') && !nombreSkill(nombre.value)) { avisa(b, 'Escribe antes el nombre de tu skill, arriba.'); nombre.focus(); return; }
    if (b.dataset.copia === 'e-final' && !$('falta').value.trim()) { avisa(b, 'Falta la respuesta del paso 4.'); return; }
    if (b.dataset.copia === 'e-corregir' && !regla()) { avisa(b, 'Escribe antes la regla.'); return; }
    try { await navigator.clipboard.writeText([...e.children].map(p => p.textContent).join('\n\n')); avisa(b, 'Copiado'); }
    catch { getSelection().selectAllChildren(e); avisa(b, 'Está seleccionado. Cópialo con Ctrl+C o Cmd+C.'); }
  }));
  /* Probar: el fallo elegido escribe la regla. */
  const regla = () => { const r = document.querySelector('[name=fallo]:checked'); return !r ? $('regla-elegida').textContent : r.dataset.otra === '1' ? $('regla').value.trim() : r.value; };
  if ($('fallos')) {
    const cambia = () => { const r = document.querySelector('[name=fallo]:checked'); $('otra').hidden = !(r && r.dataset.otra === '1'); $('regla-elegida').textContent = regla() || '…'; };
    $('fallos').addEventListener('change', cambia); $('regla').addEventListener('input', cambia);
  }
  /* Validar: las respuestas del compañero se quedan en la computadora del autor. */
  if ($('falta')) {
    const v = Guardado.leer('validacion', {}), pinta = () => $('lo-que-falta').textContent = $('falta').value.trim() || 'escribe antes la respuesta en el paso 4';
    $('falta').value = v.falta || ''; pinta();
    $('falta').addEventListener('input', () => { v.falta = $('falta').value; pinta(); Guardado.poner('validacion', v); });
    document.querySelectorAll('.linea input').forEach(r => { r.checked = v[r.name] === r.value; r.addEventListener('change', () => { v[r.name] = r.value; Guardado.poner('validacion', v); }); });
    $('borrar').addEventListener('click', () => { if (confirm('¿Borrar todas tus respuestas de hoy?')) { Guardado.borrar(); location.reload(); } });
  }
})();
