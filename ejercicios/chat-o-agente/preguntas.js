// Criterio: chat, si basta con producir texto; agente, si hacen falta herramientas
// (leer, crear o cambiar archivos, buscar en internet, consultar bases de datos).
// Para crear otro ejercicio: copiar la carpeta y cambiar este archivo.
window.EJERCICIO = {
  id: "chat-o-agente-20",
  titulo: "¿Chat o agente?",
  opciones: { chat: "Mejor chat", agente: "Mejor agente" },
  instruccion: "Lee cada encargo y pulsa «Mejor chat» o «Mejor agente».",
  consejo: "Recuerda: ¿usa o no usa herramientas?",
  preguntas: [
    { id: "t01", texto: "Explícame qué es un presupuesto por resultados.", correcta: "chat", motivo: "Solo hay que producir texto." },
    { id: "t02", texto: "Cambia el nombre de los 80 archivos de esta carpeta.", correcta: "agente", motivo: "Hay que cambiar archivos." },
    { id: "t03", texto: "Mejora la redacción de este párrafo.", correcta: "chat", motivo: "Solo hay que producir texto." },
    { id: "t04", texto: "Busca en internet las noticias de hoy sobre el Canal de Panamá.", correcta: "agente", motivo: "Hay que buscar en internet." },
    { id: "t05", texto: "Suma los gastos de esta hoja de Excel.", correcta: "agente", motivo: "Hay que leer un archivo." },
    { id: "t06", texto: "Dame cinco títulos para un taller sobre reciclaje.", correcta: "chat", motivo: "Solo hay que producir texto." },
    { id: "t07", texto: "Explícame la diferencia entre eficacia y eficiencia.", correcta: "chat", motivo: "Solo hay que producir texto." },
    { id: "t08", texto: "Lee los doce informes de esta carpeta y crea una tabla con sus compromisos.", correcta: "agente", motivo: "Hay que leer y crear archivos." },
    { id: "t09", texto: "Traduce esta frase al inglés.", correcta: "chat", motivo: "Solo hay que producir texto." },
    { id: "t10", texto: "Consulta en la base de datos cuántas solicitudes entraron ayer.", correcta: "agente", motivo: "Hay que leer una base de datos." },
    { id: "t11", texto: "Guarda esta acta en un archivo de Word.", correcta: "agente", motivo: "Hay que crear un archivo." },
    { id: "t12", texto: "Propón diez preguntas para una entrevista de trabajo.", correcta: "chat", motivo: "Solo hay que producir texto." },
    { id: "t13", texto: "Ordena esta carpeta y crea un inventario.", correcta: "agente", motivo: "Hay que cambiar y crear archivos." },
    { id: "t14", texto: "Redacta un texto breve para invitar a una reunión.", correcta: "chat", motivo: "Solo hay que producir texto." },
    { id: "t15", texto: "Di esta frase con menos palabras.", correcta: "chat", motivo: "Solo hay que producir texto." },
    { id: "t16", texto: "Busca en la web del ministerio la convocatoria más reciente.", correcta: "agente", motivo: "Hay que buscar en internet." },
    { id: "t17", texto: "Marca en este archivo los cambios entre las dos versiones del reglamento.", correcta: "agente", motivo: "Hay que leer y cambiar archivos." },
    { id: "t18", texto: "Explica qué es la inflación a un niño de diez años.", correcta: "chat", motivo: "Solo hay que producir texto." },
    { id: "t19", texto: "Convierte estos 30 documentos de Word en PDF.", correcta: "agente", motivo: "Hay que crear archivos." },
    { id: "t20", texto: "Dame argumentos a favor y en contra del teletrabajo.", correcta: "chat", motivo: "Solo hay que producir texto." }
  ]
};
