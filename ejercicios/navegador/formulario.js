// Los borradores se guardan solo en este navegador. «Enviar todas» no envía nada a ningún sitio.
(function () {
  const f = document.getElementById("solicitud"), $ = (id) => document.getElementById(id), clave = "cieps-cisternas";
  const campos = ["barrio", "contacto", "familias", "dias", "prioridad"], tabla = document.querySelector("table");
  let d = { lista: [], enviadas: false }, corrige = -1;
  try { d = JSON.parse(localStorage.getItem(clave)) || d; } catch (e) {}

  function pinta(aviso) {
    try { localStorage.setItem(clave, JSON.stringify(d)); } catch (e) {}
    const n = d.lista.length, faltan = d.lista.filter((s) => campos.some((c) => !s[c])).map((s) => s.barrio);
    tabla.hidden = !n; $("vacio").hidden = n > 0; $("vaciar").hidden = !n;
    $("lista").textContent = d.enviadas ? "Solicitudes enviadas" : "Borradores";
    f.hidden = d.enviadas; $("enviar").hidden = !n || d.enviadas; $("enviar").disabled = faltan.length > 0;
    $("titulo").textContent = corrige < 0 ? "Solicitud nueva" : "Corregir la solicitud de " + d.lista[corrige].barrio;
    $("guardar").textContent = corrige < 0 ? "Guardar borrador" : "Guardar cambios";
    tabla.tBodies[0].replaceChildren(...d.lista.map((s, i) => {
      const fila = document.createElement("tr");
      campos.forEach((c) => {
        const x = fila.insertCell();
        if (s[c]) return x.append(s[c]);
        const m = document.createElement("span"); m.className = "falta"; m.textContent = "Falta"; x.append(m);
      });
      const x = fila.insertCell();
      if (!d.enviadas) {
        const b = document.createElement("button"); b.type = "button"; b.textContent = "Corregir"; b.setAttribute("aria-label", "Corregir " + s.barrio);
        b.onclick = () => { corrige = i; campos.forEach((c) => { f.elements[c].value = s[c]; }); pinta(""); f.scrollIntoView(); f.elements.barrio.focus(); };
        x.append(b);
      }
      return fila;
    }));
    $("estado").textContent = d.enviadas ? `Has enviado ${n} solicitudes.` : [aviso, faltan.length ? `Faltan datos en ${faltan.join(", ")}. Complétalos para poder enviar.` : ""].filter(Boolean).join(" ");
  }

  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = new FormData(f), s = Object.fromEntries(campos.map((c) => [c, (v.get(c) || "").trim()]));
    if (corrige < 0) d.lista.push(s); else d.lista[corrige] = s;
    const aviso = corrige < 0 ? `Borrador de ${s.barrio} guardado.` : `Cambios de ${s.barrio} guardados.`;
    corrige = -1; f.reset(); pinta(aviso);
  });
  $("enviar").addEventListener("click", () => { d.enviadas = true; corrige = -1; pinta(""); });
  $("vaciar").addEventListener("click", () => { d = { lista: [], enviadas: false }; corrige = -1; f.reset(); pinta(""); });
  pinta("");
})();
