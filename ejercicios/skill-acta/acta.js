// Las decisiones cambian la muestra y el encargo. Las respuestas no salen del navegador.
(function () {
  const f = document.getElementById("decisiones"), hoja = document.getElementById("hoja"), encargo = document.getElementById("encargo");
  const copiado = document.getElementById("copiado"), clave = "cieps-skill-acta";
  const partes = { asistentes: "Asistentes", temas: "Temas tratados", acuerdos: "Acuerdos", tareas: "Tareas", proxima: "Próxima reunión" };
  const tareas = [["Pedir la reparación de dos cisternas", "Yadira Pinzón", "22 de enero"], ["Hacer el calendario de turnos", "Luis Bethancourt", "18 de enero"], ["Preparar la lista de contactos", "Omar Sanjur", "No consta"]];
  const el = (t, texto, clase) => { const e = document.createElement(t); if (texto) e.textContent = texto; if (clase) e.className = clase; return e; };
  const lista = (cosas) => { const u = el("ul"); cosas.forEach((c) => { const l = el("li"); l.append(...[].concat(c)); u.append(l); }); return u; };

  function leer() {
    const d = new FormData(f);
    return { institucion: f.institucion.value.trim(), partes: d.getAll("partes"), destacar: d.get("destacar"), tareas: d.get("tareas"), letra: d.get("letra"), color: d.get("color") };
  }
  function pintar(d) {
    const resalta = (que, texto) => d.destacar === que ? el("mark", texto) : texto;
    const cuerpo = {
      asistentes: () => el("p", "Marta Quintero, Luis Bethancourt, Yadira Pinzón y Omar Sanjur."),
      temas: () => lista(["Cortes de agua en tres barrios.", "Estado de las cisternas.", "Avisos a los vecinos."]),
      acuerdos: () => lista(["Enviar las cisternas por turnos.", "Avisar por WhatsApp el día antes."]),
      tareas: () => {
        if (d.tareas === "lista") return lista(tareas.map(([t, r, c]) => [t + ". ", resalta("responsables", r), ". ", resalta("fechas", c), "."]));
        const t = el("table"), c = el("tr"); ["Tarea", "Responsable", "Fecha"].forEach((x) => c.append(el("th", x))); t.append(c);
        tareas.forEach((x) => { const r = el("tr"); x.forEach((v, i) => { const y = el("td"); y.append(i === 1 ? resalta("responsables", v) : i === 2 ? resalta("fechas", v) : v); r.append(y); }); t.append(r); });
        return t;
      },
      proxima: () => { const p = el("p"); p.append(resalta("fechas", "11 de febrero"), ", 9:30."); return p; },
    };
    hoja.style.setProperty("--c", d.color); hoja.style.fontFamily = d.letra;
    hoja.replaceChildren(el("p", d.institucion || "Tu institución", "inst"), el("h3", "Acta de la reunión"), el("p", "Mesa del agua. 14 de enero de 2026.", "datos"));
    d.partes.forEach((p) => {
      const s = el("section"); if (p === "acuerdos" && d.destacar === "acuerdos") s.className = "caja", s.style.marginTop = "1rem";
      s.append(el("h4", partes[p]), cuerpo[p]()); hoja.append(s);
    });
  }
  function escribir(d) {
    const destacar = { acuerdos: "Destaca los acuerdos: ponlos dentro de un recuadro.", responsables: "Destaca los responsables: escribe sus nombres en negrita y en color.", fechas: "Destaca las fechas: escríbelas en negrita y en color." }[d.destacar];
    const l = ["Crea una skill con el nombre acta. Guárdala dentro de la carpeta Actas, en el archivo .claude/skills/acta/SKILL.md. No la guardes en ningún otro sitio.", "",
      "La skill convierte los apuntes de una reunión en un acta de Word de una página.", "",
      "Contenido"];
    if (d.institucion) l.push("- Arriba, el nombre de la institución: " + d.institucion + ".");
    l.push("- Título: Acta de la reunión. Debajo, el nombre del grupo y la fecha.", "- Partes, en este orden: " + d.partes.map((p) => partes[p]).join(", ") + ".", "- " + destacar);
    if (d.partes.includes("tareas")) l.push(d.tareas === "tabla" ? "- Las tareas van en una tabla con tres columnas: tarea, responsable y fecha." : "- Las tareas van en una lista. Cada una lleva su responsable y su fecha.");
    l.push("", "Formato", "- Letra: " + d.letra + ".", "- Color de los títulos: " + d.color + ".", "",
      "Reglas", "- Usa solo lo que dicen los apuntes.", "- Si falta un dato, escribe «No consta».", "- Antes de terminar, compara el acta con los apuntes.", "",
      "Crea solo la skill. No hagas ningún acta todavía.");
    encargo.textContent = l.join("\n");
  }
  function todo() { const d = leer(); pintar(d); escribir(d); copiado.textContent = ""; return d; }

  try {
    const g = JSON.parse(localStorage.getItem(clave));
    if (g) { f.institucion.value = g.institucion || ""; f.querySelectorAll("[name]").forEach((c) => { c.checked = [].concat(g[c.name]).includes(c.value); }); }
  } catch (e) {}
  f.addEventListener("input", (e) => {
    if (e.target.name === "partes" && !leer().partes.length) e.target.checked = true;
    const d = todo(); try { localStorage.setItem(clave, JSON.stringify(d)); } catch (x) {}
  });
  f.addEventListener("submit", (e) => e.preventDefault());
  document.getElementById("copiar").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(encargo.textContent); copiado.textContent = "Copiado"; }
    catch (e) { getSelection().selectAllChildren(encargo); copiado.textContent = "Está seleccionado. Cópialo con Ctrl+C o Cmd+C."; }
  });
  todo();
})();
