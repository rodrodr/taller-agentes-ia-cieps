(function () {
  "use strict";
  const T = window.Taller, E = T.E, $ = id => document.getElementById(id);
  const ejemplo = T.url.has("ejemplo");
  const personas = n => n === 1 ? "persona ha respondido" : "personas han respondido";
  $("barras").style.setProperty("--filas", Math.ceil(E.preguntas.length / 2));
  $("titulo").textContent = E.titulo;
  const filas = E.preguntas.map(p => {
    const li = T.nodo("li"), texto = T.nodo("div", "texto"), sub = T.nodo("small");
    sub.append(T.opcion(p.correcta)); texto.append(sub, p.texto);
    const pista = T.nodo("div", "pista"), barra = T.nodo("i");
    pista.append(barra); texto.append(pista);
    const cifra = T.nodo("div", "cifra"); li.append(texto, cifra); $("barras").append(li);
    return { p, barra, cifra };
  });
  function pintar(d) {
    const n = d.participantes;
    if ($("n").textContent !== String(n)) { $("n").textContent = n; $("n-texto").textContent = personas(n); }
    $("resumen").textContent = n ? `${n} ${personas(n)}. Porcentaje de aciertos en cada encargo:` : "Todavía no hay respuestas.";
    filas.forEach(({ p, barra, cifra }) => {
      const c = d.conteo[p.id] || {}, ops = Object.keys(E.opciones);
      const base = ops.reduce((a, o) => a + (c[o] || 0), 0);
      const pct = base ? Math.round(100 * (c[p.correcta] || 0) / base) : null;
      barra.style.width = (pct || 0) + "%";
      cifra.textContent = pct === null ? "–" : pct + " %";
    });
  }
  function avisar(texto) { if ($("aviso").textContent !== texto) $("aviso").textContent = texto; $("aviso").hidden = !texto; }
  const deEjemplo = () => {
    const conteo = {}, bien = [20, 18, 19, 14, 17, 16, 19];
    E.preguntas.forEach((p, i) => {
      const otra = Object.keys(E.opciones).find(o => o !== p.correcta), a = bien[i % bien.length];
      conteo[p.id] = { [p.correcta]: a, [otra]: 20 - a };
    });
    return { participantes: 20, conteo };
  };
  async function ciclo() {
    let espera = 4000;
    if (!document.hidden) {
      try {
        pintar(ejemplo ? deEjemplo() : await T.resultados());
        avisar(ejemplo ? "Datos de ejemplo, inventados para ver la página."
          : T.C.direccion ? "" : "Prueba local: solo cuenta las respuestas dadas en este navegador.");
      } catch { avisar("Sin conexión con la hoja de respuestas. Se vuelve a intentar solo."); espera = 8000; }
    }
    setTimeout(ciclo, espera);
  }
  $("ver").addEventListener("click", () => {
    const abrir = $("detalle").hidden;
    $("detalle").hidden = !abrir; $("espera").hidden = abrir;
    $("ver").textContent = abrir ? "Ocultar resultados" : "Mostrar resultados";
    $("ver").setAttribute("aria-expanded", String(abrir));
  });
  ciclo();
})();
