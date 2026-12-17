// Contenido de la landing de Disco, sacado de FICHA.md.
// Puedes pedirle cambios a Claude con tus palabras (pasando por /coding-agent).

export const producto = {
  nombre: "Disco",
  slogan: "Tu idea merece crecer",
  // Frase del proyecto: ¿Qué es? → ¿Para quién? → ¿Qué soluciona?
  titulo: "Haz crecer tu emprendimiento con tips hechos para ti",
  subtitulo:
    "Disco es la app para emprendedores que no saben por dónde empezar. Cuéntanos de tu negocio y qué necesitas, y te damos tips personalizados con IA.",
  botonPrincipal: "Empieza",
  pasos: [
    {
      titulo: "Cuéntanos de tu emprendimiento",
      texto: "Qué vendes y qué necesitas: vender más, redes sociales, precios…",
    },
    {
      titulo: "Recibe tus tips",
      texto: "Disco te muestra consejos pensados para tu negocio, no consejos sueltos.",
    },
    {
      titulo: "Guarda tus favoritos",
      texto: "Marca con ⭐ los tips que más te sirven y vuelve a ellos cuando quieras.",
    },
  ],
  beneficios: [
    {
      titulo: "Hecho para tu caso",
      texto: "Nada de consejos genéricos de internet: cada tip parte de lo que nos cuentas.",
    },
    {
      titulo: "Claro y rápido",
      texto: "Tips cortos y concretos que puedes aplicar hoy mismo.",
    },
    {
      titulo: "Siempre a la mano",
      texto: "Tus tips favoritos quedan guardados en tu cuenta, desde el celular o el computador.",
    },
  ],
  // El socio de marketing: el agente de voz con IA (llega en la Capa 5).
  agente: {
    titulo: "Tu socio de marketing con IA",
    texto:
      "Háblale con tu voz y te ayuda a sacar tu emprendimiento adelante.",
    funciones: [
      { icono: "💡", titulo: "Tips", texto: "Ideas para hacer crecer tu negocio." },
      { icono: "✨", titulo: "Slogan", texto: "Te ayuda a crear una frase que la gente recuerde." },
      { icono: "📱", titulo: "Textos para redes", texto: "Publicaciones y anuncios listos para usar." },
      { icono: "🎨", titulo: "Ideas de logo", texto: "Qué dibujo, qué colores y qué estilo usar." },
    ],
    pronto: "Y con Disco creas tu logo, tus imágenes y tu página web, ¡todo gratis!",
  },
  // Las ideas que vienen después del MVP.
  loQueViene: [
    { icono: "🛒", titulo: "Vende en internet", texto: "Te ayudamos a montar tu tienda online." },
    { icono: "🛵", titulo: "Pedidos por Rappi, Uber Eats y más", texto: "Todos tus pedidos en un solo lugar." },
    { icono: "📱", titulo: "Disco maneja tus redes", texto: "Crea videos y publicaciones por ti." },
    { icono: "📣", titulo: "Crea tu publicidad", texto: "Anuncios listos para publicar." },
    { icono: "💡", titulo: "Ideas de productos nuevos", texto: "Para que tu emprendimiento siga creciendo.", listo: true },
    { icono: "📦", titulo: "Encuentra tu materia prima", texto: "Dónde comprar más barato y mejor.", listo: true },
  ],
  preguntas: [
    {
      pregunta: "¿Qué es Disco?",
      respuesta:
        "Una app que le da tips personalizados a emprendedores que están empezando, con ayuda de la IA.",
    },
    {
      pregunta: "¿Cómo consigo mis tips?",
      respuesta:
        "Entras, nos cuentas de qué es tu emprendimiento y qué necesitas, y Disco te muestra tus tips.",
    },
    {
      pregunta: "¿Cómo guardo un tip?",
      respuesta: "Tócale la ⭐ y queda en tus favoritos para verlo cuando quieras.",
    },
    {
      pregunta: "¿Qué hace el socio de marketing?",
      respuesta:
        "Es un asistente de IA al que le hablas con tu voz: te da tips, te ayuda con tu slogan, tus textos para redes y tus ideas de logo.",
    },
  ],
  // Colores de la marca Disco.
  colores: {
    principal: "#FFC93C", // amarillo
    secundario: "#2F80ED", // azul
    oscuro: "#0B1F4D", // azul oscuro para textos
  },
};
