// Los idiomas de la landing de Disco: español (el de siempre) e inglés.
import { producto } from "@/content/producto";
import { fotosEmprendimientos, type Foto } from "@/content/fotos";

export type Idioma = "es" | "en";

// El idioma elegido se guarda en esta cookie del navegador.
export const COOKIE_IDIOMA = "disco-idioma";

// Si eligió un idioma, ese. Si no, inglés solo cuando su celular o computador está en inglés.
export function elegirIdioma(cookie: string | undefined, idiomasDelNavegador: string | null): Idioma {
  if (cookie === "es" || cookie === "en") return cookie;
  const primero = (idiomasDelNavegador ?? "").split(",")[0]?.trim().toLowerCase() ?? "";
  return primero.startsWith("en") ? "en" : "es";
}

// Los textos de producto.ts en inglés, con la misma forma. Los precios no cambian.
const productoEn = {
  ...producto,
  slogan: "Your idea deserves to grow",
  titulo: "Grow your business with tips made just for you",
  subtitulo:
    "Disco is the app for young entrepreneurs who don't know where to start. Tell us about your business and what you need, and our AI gives you personalized tips.",
  botonPrincipal: "Get started",
  pasos: [
    { titulo: "Tell us about your business", texto: "What you sell and what you need: more sales, social media, pricing…" },
    { titulo: "Get your tips", texto: "Disco shows you advice made for your business, not random tips." },
    { titulo: "Save your favorites", texto: "Star ⭐ the tips that help you most and come back to them anytime." },
  ],
  beneficios: [
    { titulo: "Made for you", texto: "No generic internet advice: every tip starts from what you tell us." },
    { titulo: "Quick and clear", texto: "Short, concrete tips you can use today." },
    { titulo: "Always at hand", texto: "Your favorite tips stay saved in your account, on your phone or computer." },
  ],
  agente: {
    titulo: "Your AI marketing partner",
    texto: "Talk to it with your voice and it helps you move your business forward.",
    funciones: [
      { icono: "💡", titulo: "Tips", texto: "Ideas to grow your business." },
      { icono: "✨", titulo: "Slogan", texto: "Helps you create a line people remember." },
      { icono: "📱", titulo: "Social posts", texto: "Posts and ads ready to use." },
      { icono: "🎨", titulo: "Logo ideas", texto: "Which drawing, colors and style to use." },
    ],
    pronto: "With Disco Pro you also create your logo, your images and your website.",
  },
  loQueViene: [
    { icono: "🛒", titulo: "Sell online", texto: "Your own website with your products and orders through WhatsApp.", listo: true },
    { icono: "🛵", titulo: "Orders from Rappi, Uber Eats and more", texto: "All your orders in one place." },
    { icono: "📱", titulo: "Disco runs your socials", texto: "Creates videos and posts for you." },
    { icono: "📣", titulo: "Create your ads", texto: "Ads ready for Instagram and WhatsApp.", listo: true },
    { icono: "💡", titulo: "New product ideas", texto: "So your business keeps growing.", listo: true },
    { icono: "📦", titulo: "Find your supplies", texto: "Where to buy cheaper and better.", listo: true },
  ],
  planes: [
    {
      ...producto.planes[0],
      nombre: "Free",
      periodo: "forever",
      incluye: ["Up to 3 businesses", "Personalized tips", "New product ideas", "Where to buy your supplies", "AI marketing partner"],
    },
    {
      ...producto.planes[1],
      periodo: "per month",
      incluye: ["Everything in Free", "Up to 3 businesses", "Logo maker", "Ad images", "1 website per business (up to 20 changes a day)", "Your partner builds your website"],
    },
    {
      ...producto.planes[2],
      periodo: "per month",
      incluye: ["Everything in Disco Pro", "Up to 5 businesses", "1 website for each business", "Great if you run several businesses"],
    },
  ],
  planAnual: "Or pay for the whole year: $79 (that's $6.60 a month).",
  preguntas: [
    {
      pregunta: "How much does Disco cost?",
      respuesta:
        "Tips, growth ideas and the marketing partner are free. With Disco Pro, for $9.99 a month, you also create your logo, your ad images and your website.",
    },
    { pregunta: "What is Disco?", respuesta: "An app that gives personalized tips to entrepreneurs who are just starting out, with help from AI." },
    { pregunta: "How do I get my tips?", respuesta: "Sign in, tell us what your business is about and what you need, and Disco shows you your tips." },
    { pregunta: "How do I save a tip?", respuesta: "Tap the ⭐ and it goes to your favorites so you can see it anytime." },
    {
      pregunta: "What does the marketing partner do?",
      respuesta: "It's an AI assistant you talk to with your voice: it gives you tips and helps with your slogan, social posts and logo ideas.",
    },
  ],
} satisfies typeof producto;

// Las partes de las fotos traducidas (el autor y la licencia no cambian).
const fotosEn: Record<string, { parte: string; alt: string }> = {
  "/fotos/01-galletas.jpg": { parte: "Cookies and desserts", alt: "Freshly baked chocolate chip cookies" },
  "/fotos/02-cupcakes.jpg": { parte: "Baking", alt: "Chocolate cupcakes with raspberry frosting" },
  "/fotos/03-accesorios.jpg": { parte: "Accessories", alt: "Silver necklace with three pearls" },
  "/fotos/04-jabones.jpg": { parte: "Handmade", alt: "Colorful handmade soaps in little boxes" },
  "/fotos/05-tejidos.jpg": { parte: "Knitting", alt: "Balls of yarn in many colors" },
};

// Los textos que estaban escritos directo en la landing.
const interfaz = {
  es: {
    comoFunciona: "Cómo funciona",
    pruebalo: "👉 Pruébalo ya: toca “Hablar con mi socio” abajo a la derecha.",
    paraTi: "Para emprendimientos como el tuyo",
    paraTiTexto: "Galletas, postres, accesorios, cosas hechas a mano… Disco te da tips para cada uno.",
    porQue: "Por qué Disco",
    planes: "Planes 💰",
    planesTexto: "Empieza gratis y pásate a Pro cuando quieras crecer más.",
    masCompleto: "El más completo",
    noDisponible: "No disponible",
    loQueViene: "Lo que viene en Disco 🚀",
    loQueVieneTexto: "Esto es solo el comienzo. Algunas ya las puedes usar en Mi espacio:",
    yaDisponible: "¡Ya disponible!",
    preguntas: "Preguntas frecuentes",
    listo: "¿Listo para hacer crecer tu emprendimiento?",
    foto: "Foto",
    iniciarSesion: "Iniciar sesión",
    crearCuenta: "Crear cuenta",
    miCuenta: "Mi cuenta",
    comienza: "Comienza",
    cambiarIdioma: "Cambiar idioma",
  },
  en: {
    comoFunciona: "How it works",
    pruebalo: "👉 Try it now: tap “Hablar con mi socio” (talk to my partner) at the bottom right.",
    paraTi: "For businesses like yours",
    paraTiTexto: "Cookies, desserts, accessories, handmade goods… Disco has tips for each one.",
    porQue: "Why Disco",
    planes: "Plans 💰",
    planesTexto: "Start free and switch to Pro whenever you want to grow more.",
    masCompleto: "Most complete",
    noDisponible: "Not available",
    loQueViene: "Coming to Disco 🚀",
    loQueVieneTexto: "This is just the beginning. Some you can already use in My space:",
    yaDisponible: "Available now!",
    preguntas: "FAQ",
    listo: "Ready to grow your business?",
    foto: "Photo",
    iniciarSesion: "Log in",
    crearCuenta: "Sign up",
    miCuenta: "My account",
    comienza: "Let's go",
    cambiarIdioma: "Change language",
  },
};

export type TextosInterfaz = (typeof interfaz)["es"];

// Todo lo que la landing necesita en el idioma elegido.
export function contenidoLanding(idioma: Idioma) {
  const fotos: Foto[] =
    idioma === "en" ? fotosEmprendimientos.map((f) => ({ ...f, ...(fotosEn[f.archivo] ?? {}) })) : fotosEmprendimientos;
  return { p: idioma === "en" ? productoEn : producto, t: interfaz[idioma], fotos };
}
