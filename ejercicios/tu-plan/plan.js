/* Recupera la skill y las tareas del día. El plan se guarda en este navegador y se descarga como texto. */
(function () {
  const $ = i => document.getElementById(i), PREGUNTAS = [['normal', '¿Tu skill hace bien el caso normal?'], ['incompleto', '¿Avisa cuando falta un dato?'], ['trampa', '¿Avisa de una contradicción y no sigue órdenes escondidas?'], ['otra', '¿Otra persona la ha usado sin tu ayuda?']];
  const elegida = Guardado.leer('elegida', null), fichas = Guardado.leer('ficha', {}), usos = Guardado.leer('usos', []);
  const f = elegida && (fichas[(elegida.reserva ? 'r' : 'p') + elegida.i] || (elegida.reserva ? RESERVA[elegida.i] : null));
  const v = Guardado.leer('plan', {}), guardar = () => { Guardado.poner('plan', v); $('mensaje').textContent = ''; };
  $('nombre').value = Guardado.leer('nombre', '') || nombreSkill((f && f.nombre) || '');
  $('nombre').addEventListener('change', () => { $('nombre').value = nombreSkill($('nombre').value); Guardado.poner('nombre', $('nombre').value); });

  const pinta = () => {
    const r = PREGUNTAS.map(([n]) => v[n]);
    $('resultado').textContent = r.some(x => !x) ? '' : r.every(x => x === 'Sí') ? 'Tu skill está lista.' : 'Lo que falta será la primera tarea de tu plan.';
  };
  document.querySelectorAll('.linea input').forEach(r => { r.checked = v[r.name] === r.value; r.addEventListener('change', () => { v[r.name] = r.value; guardar(); pinta(); }); });
  pinta();

  /* Solo las tareas con tres síes y las de reserva, sin la que ya tiene skill. */
  const propias = usos.filter((u, i) => u.texto.trim() && u.r.every(x => x === true) && !(elegida && !elegida.reserva && elegida.i === i)).map(u => u.texto.trim());
  const reserva = RESERVA.filter((x, i) => !(elegida && elegida.reserva && elegida.i === i)).map(x => x.tarea);
  [1, 2].forEach(n => {
    const s = $('tarea' + n), d = $('fecha' + n);
    s.append(new Option('Elige una tarea', ''));
    [['Tus tareas', propias], ['Tareas de reserva', reserva]].forEach(([t, l]) => {
      if (!l.length) return;
      const g = document.createElement('optgroup'); g.label = t; [...new Set(l)].forEach(x => g.append(new Option(x, x))); s.append(g);
    });
    s.value = v['tarea' + n] || ''; if (s.selectedIndex < 0) s.value = '';
    d.value = v['fecha' + n] || '';
    s.addEventListener('change', () => { v['tarea' + n] = s.value; guardar(); });
    d.addEventListener('change', () => { v['fecha' + n] = d.value; guardar(); });
  });

  const dia = t => new Date(t + 'T12:00').toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' });
  $('descargar').addEventListener('click', () => {
    const nombre = nombreSkill($('nombre').value), p = [1, 2].map(n => [$('tarea' + n).value, $('fecha' + n).value]);
    const faltan = [[nombre, 'el nombre de tu skill'], [PREGUNTAS.every(([n]) => v[n]), 'responder a las cuatro preguntas'], [p[0][0] && p[1][0], 'elegir dos tareas'], [p[0][1] && p[1][1], 'poner las dos fechas']].filter(x => !x[0]).map(x => x[1]);
    if (faltan.length) { $('mensaje').textContent = 'Falta: ' + faltan.join(', ') + '.'; return; }
    if (p[0][0] === p[1][0]) { $('mensaje').textContent = 'Has elegido la misma tarea dos veces. Cambia una.'; return; }
    const orden = p.sort((a, b) => a[1].localeCompare(b[1])), no = PREGUNTAS.filter(([n]) => v[n] === 'No');
    const t = ['MI PLAN', '', 'Mi skill: ' + nombre].concat(PREGUNTAS.map(([n, q]) => q + ' ' + v[n]));
    if (no.length) t.push('', 'Lo primero: corregir la skill ' + nombre + ' y repetir las pruebas con respuesta «No».');
    t.push('', 'Mis próximas skills'); orden.forEach(([a, b], i) => t.push(`${i + 1}. ${a}: ${dia(b)}`));
    t.push('', 'Los seis pasos', 'Elegir, planificar, crear, probar, validar y usar.', '', 'La página del curso', 'https://rodrodr.github.io/taller-agentes-ia-cieps/');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t.join('\r\n') + '\r\n'], { type: 'text/plain;charset=utf-8' }));
    a.download = 'plan.txt'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    $('mensaje').textContent = 'Plan descargado: plan.txt. Está en tu carpeta de descargas.';
  });
  $('borrar').addEventListener('click', () => { if (confirm('¿Borrar todas tus respuestas de hoy?')) { Guardado.borrar(); location.reload(); } });
})();
