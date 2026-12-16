// Datos de ejemplo para "Mi espacio".
// En la Capa 3 se cambian por datos reales guardados en Supabase.

export type Necesidad = "vender-mas" | "redes-sociales" | "precios";

export const necesidades: { id: Necesidad; nombre: string }[] = [
  { id: "vender-mas", nombre: "Vender más" },
  { id: "redes-sociales", nombre: "Redes sociales" },
  { id: "precios", nombre: "Precios" },
];

export type Emprendimiento = {
  nombre: string;
  tipo: string;
  necesidad: Necesidad;
};

export const emprendimientoEjemplo: Emprendimiento = {
  nombre: "Postres de la Abuela",
  tipo: "Comida",
  necesidad: "vender-mas",
};

export type Tip = {
  id: string;
  titulo: string;
  texto: string;
  categoria: Necesidad;
};

export const tips: Tip[] = [
  {
    id: "tip-1",
    titulo: "Ofrece un combo",
    texto: "Junta dos productos a un precio un poco menor. La gente compra más cuando siente que ahorra.",
    categoria: "vender-mas",
  },
  {
    id: "tip-2",
    titulo: "Pide recomendaciones",
    texto: "Dale un descuento a cada cliente que traiga a un amigo. El voz a voz es tu mejor publicidad.",
    categoria: "vender-mas",
  },
  {
    id: "tip-3",
    titulo: "Publica a la misma hora",
    texto: "Elige 3 días a la semana y publica siempre a la misma hora. Tus seguidores aprenden a buscarte.",
    categoria: "redes-sociales",
  },
  {
    id: "tip-4",
    titulo: "Muestra el detrás de cámaras",
    texto: "Un video corto de cómo haces tu producto genera confianza y más comentarios que una foto.",
    categoria: "redes-sociales",
  },
  {
    id: "tip-5",
    titulo: "Calcula tu costo real",
    texto: "Suma materiales, transporte y tu tiempo. Tu precio debe cubrir todo eso y dejarte ganancia.",
    categoria: "precios",
  },
  {
    id: "tip-6",
    titulo: "Revisa a tu competencia",
    texto: "Mira 3 negocios parecidos al tuyo. No tienes que ser el más barato, sino el que mejor explica su valor.",
    categoria: "precios",
  },
];

export type IdeaLogo = { id: string; titulo: string; texto: string };

export const ideasLogo: IdeaLogo[] = [
  { id: "logo-1", titulo: "Inicial en un círculo", texto: "La primera letra de tu marca dentro de un círculo de color. Simple y fácil de recordar." },
  { id: "logo-2", titulo: "Un dibujo de tu producto", texto: "Un ícono sencillo de lo que vendes, con una o dos líneas, en tu color principal." },
  { id: "logo-3", titulo: "Solo el nombre", texto: "Tu nombre con una letra llamativa y gruesa. Queda bien en redes y en empaques." },
];

export type TextoRedes = { id: string; titulo: string; texto: string };

export const textosRedes: TextoRedes[] = [
  { id: "texto-1", titulo: "Lanzamiento", texto: "¡Llegó algo nuevo! 🎉 Escríbenos por DM y sé de los primeros en probarlo." },
  { id: "texto-2", titulo: "Promoción", texto: "Solo este fin de semana: 2x1 en tus favoritos. ¡Etiqueta a quien te lo vas a regalar! 💛" },
  { id: "texto-3", titulo: "Agradecimiento", texto: "Gracias por apoyar un emprendimiento local. Cada compra nos ayuda a crecer 🙌" },
];
