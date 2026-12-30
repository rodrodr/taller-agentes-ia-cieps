(function () {
  "use strict";
  const T = window.Taller, E = T.E, app = document.getElementById("app");
  const total = E.preguntas.length;
  const nuevo = () => ({
    participante: Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, "0")).join(""),
    respuestas: {}, enviado: false
  });
  let s = T.leer(T.clave, null) || nuevo();
  const guardar = () => T.guardar(T.clave, s);
  const boton = (clase, texto, accion) => {
    const b = T.nodo("button", clase, texto); b.type = "button"; b.addEventListener("click", accion); return b;
  };
  function pintar(enfocar, ...hijos) {
    const d = T.nodo("div", "pila"); d.append(...hijos); app.replaceChildren(d);
    if (enfocar) { enfocar.tabIndex = -1; enfocar.focus({ preventScroll: true }); scrollTo(0, 0); }
  }
  const sigue = document.querySelector(".sigue");   // se esconde mientras se responde
  function inicio(foco) {
    sigue.hidden = false;
    const h = T.nodo("h1", "", E.titulo);
    pintar(foco && h, h, T.nodo("p", "instruccion", E.instruccion),
      ...(E.consejo ? [T.nodo("p", "consejo", E.consejo)] : []),
      boton("principal", "Empezar", () => pregunta(0)),
      T.nodo("p", "suave", `${total} encargos. Respuestas anónimas.`));
  }
  function pregunta(i) {
    sigue.hidden = true;
    const p = E.preguntas[i];
    const avance = T.nodo("div", "avance"), barra = T.nodo("progress");
    barra.max = total; barra.value = i + 1; barra.setAttribute("aria-label", "Avance");
    avance.append(T.nodo("span", "", `${i + 1} de ${total}`), barra);
    const h = T.nodo("h1", "encargo", `«${p.texto.replace(/\.$/, "")}»`);
    const caja = T.nodo("div", "opciones");
    Object.keys(E.opciones).forEach(o => {
      const b = boton(o, "", () => {
        s.respuestas[p.id] = o; guardar();
        i + 1 < total ? pregunta(i + 1) : terminar();
      });
      b.setAttribute("aria-pressed", String(s.respuestas[p.id] === o));
      b.append(T.icono(o), T.nodo("span", "", E.opciones[o])); caja.append(b);
    });
    pintar(h, avance, h, caja, boton("secundario", "Volver", () => i ? pregunta(i - 1) : inicio(true)));
  }
  async function enviar(estado) {
    const actual = s;
    estado.replaceChildren(T.nodo("span", "", "Enviando tus respuestas…"));
    try {
      await T.enviar({ participante: actual.participante, respuestas: actual.respuestas });
      actual.enviado = true; if (s === actual) guardar();
      estado.replaceChildren(T.nodo("span", "", T.C.direccion ? "Respuestas enviadas." : "Prueba local: respuestas guardadas en este navegador."));
    } catch {
      estado.replaceChildren(T.nodo("span", "mal", "No se han podido enviar tus respuestas."), boton("secundario", "Reintentar", () => enviar(estado)));
    }
  }
  function terminar(foco = true) {
    sigue.hidden = false;
    const aciertos = E.preguntas.filter(p => s.respuestas[p.id] === p.correcta).length;
    const h = T.nodo("h1", "", `${aciertos} de ${total} aciertos`);
    const lista = T.nodo("ol", "revision");
    // Primero los fallos, que son los que hay que repasar.
    const falla = p => s.respuestas[p.id] !== p.correcta;
    [...E.preguntas.filter(falla), ...E.preguntas.filter(p => !falla(p))].forEach(p => {
      const ok = s.respuestas[p.id] === p.correcta, li = T.nodo("li"), d = T.nodo("div", "detalle");
      d.append(T.nodo("span", ok ? "bien" : "mal", ok ? "✓ Correcto:" : "✗ Era:"), T.opcion(p.correcta), T.nodo("span", "suave", p.motivo));
      li.append(T.nodo("p", "texto", p.texto), d); lista.append(li);
    });
    const estado = T.nodo("div", "estado"); estado.setAttribute("role", "status");
    const curso = T.nodo("a", "", "Volver a la página del curso"); curso.href = "../../index.html";
    pintar(foco && h, h, estado, curso, lista,
      boton("secundario", "Responde otra persona", () => { s = nuevo(); guardar(); inicio(true); }));
    s.enviado ? estado.append(T.nodo("span", "", "Respuestas ya enviadas.")) : enviar(estado);
  }
  E.preguntas.every(p => s.respuestas[p.id]) ? terminar(false) : inicio(false);
})();
