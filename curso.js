// Un día por pestaña. Al empezar se abre el día de hoy, según la fecha de Panamá; fuera del curso, el lunes.
// Al volver de un ejercicio se abre lo mismo que había. Sin JavaScript se ven los cuatro días seguidos.
(function () {
  const hoy = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Panama", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const lista = document.querySelector(".dias"), pestañas = [...lista.children], paneles = [...document.querySelectorAll(".panel")];
  const bloques = [...document.querySelectorAll("details")], clave = "cieps-portada";
  let visto = {};
  try { visto = JSON.parse(sessionStorage.getItem(clave)) || {}; } catch (e) {}
  if (visto.hoy !== hoy) visto = { hoy };
  // El dibujo de la portada se mueve una vez al día; al volver de un ejercicio, ya está ordenado.
  if (!visto.muestra) { visto.muestra = true; document.querySelector(".muestra").classList.add("estrena"); }
  const guardar = () => { try { sessionStorage.setItem(clave, JSON.stringify(visto)); } catch (e) {} };
  const parar = (caja) => caja.querySelectorAll("video").forEach((v) => v.pause());

  // Se vuelve al bloque del ejercicio del que se viene, también si se llegó a él con «Siguiente».
  const entrada = performance.getEntriesByType("navigation")[0], viene = document.referrer.split(/[?#]/)[0].replace(/\/$/, "/index.html");
  const origen = entrada && entrada.type === "navigate" && [...document.querySelectorAll(".ejercicio")].find((a) => a.href === viene);
  if (origen) { visto.dia = origen.closest(".panel").id; visto.bloque = bloques.indexOf(origen.closest("details")); }

  function abrir(id) {
    pestañas.forEach((p, i) => {
      const activa = paneles[i].id === id;
      p.setAttribute("aria-selected", activa); p.tabIndex = activa ? 0 : -1;
      paneles[i].hidden = !activa;
      if (!activa) parar(paneles[i]);
    });
    visto.dia = id; guardar();
  }

  lista.setAttribute("role", "tablist");
  pestañas.forEach((p, i) => {
    p.setAttribute("role", "tab"); p.setAttribute("aria-controls", paneles[i].id); paneles[i].setAttribute("role", "tabpanel");
    p.addEventListener("click", (e) => { e.preventDefault(); abrir(paneles[i].id); });
    p.addEventListener("keydown", (e) => {
      const n = pestañas.length, a = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1, " ": i }[e.key];
      if (a === undefined) return;
      e.preventDefault(); abrir(paneles[a].id); pestañas[a].focus();
    });
  });
  bloques.forEach((d, i) => {
    if (visto.bloque === i) d.open = true;
    d.addEventListener("toggle", () => {
      if (d.open) visto.bloque = i; else { parar(d); if (visto.bloque === i) delete visto.bloque; }
      guardar();
    });
  });

  const deHoy = paneles.find((p) => p.dataset.dia === hoy);
  if (deHoy) {
    const marca = document.createElement("span");
    marca.className = "marca"; marca.textContent = "Hoy";
    deHoy.querySelector("h2").append(" ", marca);
  }
  const pedido = paneles.find((p) => "#" + p.id === location.hash);
  abrir((pedido || paneles.find((p) => p.id === visto.dia) || deHoy || paneles[0]).id);
})();
