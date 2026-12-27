(function () {
  "use strict";
  const E = window.EJERCICIO, C = window.CONFIG;
  const url = new URLSearchParams(location.search);
  const pedida = url.get("sesion") || "";
  const sesion = /^[a-z][a-z0-9-]{0,39}$/i.test(pedida) ? pedida : C.sesion;
  const clave = "taller:" + E.id + ":" + sesion;
  const ICONOS = {
    chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
    agente: '<path d="M3 6h6l2 3h10v10H3z"/><path d="m9 14 2 2 4-4"/>'
  };
  function leer(k, defecto) { try { return JSON.parse(localStorage.getItem(k)) ?? defecto; } catch { return defecto; } }
  function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }
  function nodo(etiqueta, clase, texto) {
    const n = document.createElement(etiqueta);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }
  function icono(tipo) {
    const s = nodo("span", "icono");
    s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONOS[tipo] + "</svg>";
    return s;
  }
  function opcion(tipo) {
    const s = nodo("span", "opcion " + tipo);
    s.append(icono(tipo), nodo("b", "", E.opciones[tipo]));
    return s;
  }
  async function pedir(direccion, opciones) {
    const corte = new AbortController();
    const reloj = setTimeout(() => corte.abort(), 25000);
    try {
      const r = await fetch(direccion, { ...opciones, signal: corte.signal });
      const j = await r.json();
      if (!r.ok || !j.ok) throw new Error(j.error || "respuesta no válida");
      return j;
    } finally { clearTimeout(reloj); }
  }
  // Una entrega = { participante, respuestas }. Repetir el envío no la duplica.
  async function enviar(entrega) {
    if (!C.direccion) {
      const todas = leer(clave + ":local", {});
      todas[entrega.participante] = entrega.respuestas;
      if (!guardar(clave + ":local", todas)) throw new Error("sin almacenamiento");
      return;
    }
    // text/plain evita la consulta previa CORS, que Google no admite.
    // Google atiende los envíos en fila: si el turno tarda, se reintenta solo.
    for (let intento = 1; ; intento++) {
      try {
        return await pedir(C.direccion, {
          method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ ejercicio: E.id, sesion, ...entrega })
        });
      } catch (error) {
        if (intento === 4 || !navigator.onLine) throw error;
        await new Promise(r => setTimeout(r, 1000 * intento + Math.random() * 2000));
      }
    }
  }
  function contar(entregas) {
    const conteo = {};
    entregas.forEach(r => Object.entries(r).forEach(([p, o]) => {
      conteo[p] = conteo[p] || {}; conteo[p][o] = (conteo[p][o] || 0) + 1;
    }));
    return { participantes: entregas.length, conteo };
  }
  async function resultados() {
    if (!C.direccion) return contar(Object.values(leer(clave + ":local", {})));
    const q = new URLSearchParams({ ejercicio: E.id, sesion, t: Date.now() });
    return pedir(C.direccion + "?" + q);
  }
  window.Taller = { E, C, url, sesion, clave, leer, guardar, nodo, icono, opcion, enviar, resultados };
})();
