// Lugares donde un emprendedor joven puede vender, con la búsqueda que abrimos en Google Maps.
// Las categorías son las mismas del creador de logos (src/content/logos.ts).

export type LugarVenta = { id: string; icono: string; titulo: string; texto: string; busqueda: string };

export const lugaresParaTodos: LugarVenta[] = [
  { id: "vender-ferias", icono: "🎪", titulo: "Ferias de emprendimiento", texto: "Ferias donde muchos emprendedores ponen su puesto. Pregunta cuánto cuesta el puesto y lleva muestras para regalar.", busqueda: "ferias de emprendimiento" },
  { id: "vender-mercados", icono: "🧺", titulo: "Mercados y mercadillos", texto: "Mercados de fin de semana y mercadillos de barrio: mucha gente pasa caminando y compra por antojo.", busqueda: "mercadillo fin de semana" },
  { id: "vender-bazares", icono: "🎁", titulo: "Bazares navideños y de temporada", texto: "En diciembre y fechas especiales hay bazares en colegios, centros comerciales e iglesias. Es cuando más se vende.", busqueda: "bazar navideño" },
  { id: "vender-centros", icono: "🏬", titulo: "Centros comerciales", texto: "Muchos centros comerciales hacen ferias o alquilan islas por días. Pregunta en la administración.", busqueda: "centro comercial" },
  { id: "vender-parques", icono: "🌳", titulo: "Parques y ciclovías", texto: "Los domingos en parques y ciclovías hay mucha gente. Averigua si necesitas permiso en tu ciudad.", busqueda: "parque ciclovía" },
  { id: "vender-colegio", icono: "🏫", titulo: "Tu colegio o universidad", texto: "Pide permiso para vender en el descanso o en eventos del colegio. Tus compañeros son tus primeros clientes.", busqueda: "colegios" },
];

export const lugaresPorCategoria: Record<string, LugarVenta[]> = {
  comida: [
    { id: "vender-cafes", icono: "☕", titulo: "Cafeterías y tiendas de barrio", texto: "Ofrece dejar tus productos a consignación: la tienda vende y tú le das una parte.", busqueda: "cafeterías" },
    { id: "vender-oficinas", icono: "🏢", titulo: "Oficinas y conjuntos", texto: "Lleva muestras a oficinas o conjuntos cerca y deja tu WhatsApp para pedidos.", busqueda: "conjunto residencial" },
  ],
  moda: [
    { id: "vender-boutiques", icono: "👗", titulo: "Tiendas de diseño local", texto: "Hay tiendas que venden marcas pequeñas. Pregunta si reciben productos a consignación.", busqueda: "tienda diseño local" },
    { id: "vender-pulgas", icono: "🛍️", titulo: "Mercados de pulgas", texto: "Mercados de pulgas y de diseño, donde la gente busca cosas únicas.", busqueda: "mercado de las pulgas" },
  ],
  hogar: [
    { id: "vender-viveros", icono: "🪴", titulo: "Viveros y tiendas de decoración", texto: "Ofrece tus productos en viveros y tiendas de decoración del barrio.", busqueda: "vivero decoración" },
  ],
  arte: [
    { id: "vender-galerias", icono: "🎨", titulo: "Galerías y cafés culturales", texto: "Los cafés culturales y librerías a veces exhiben y venden arte local.", busqueda: "café cultural librería" },
  ],
  tecnologia: [
    { id: "vender-tecno", icono: "💻", titulo: "Ferias de tecnología", texto: "Eventos de tecnología y videojuegos donde está tu público.", busqueda: "feria de tecnología" },
  ],
  servicios: [
    { id: "vender-coworking", icono: "🤝", titulo: "Coworkings", texto: "En los coworkings hay muchos emprendedores que pueden necesitar tu servicio.", busqueda: "coworking" },
  ],
};

export function linkMapas(busqueda: string, ciudad: string) {
  const donde = ciudad.trim() ? `en ${ciudad.trim()}` : "cerca de mí";
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${busqueda} ${donde}`)}`;
}

// Tiendas famosas donde buscar la materia prima. Cada una abre su buscador con lo que escribió el cliente.
export const tiendasMateria = [
  { id: "exito", nombre: "Éxito", color: "#FFE600", texto: "#1A1A1A", buscar: (q: string) => `https://www.exito.com/s?q=${encodeURIComponent(q)}` },
  { id: "d1", nombre: "D1", color: "#E30613", texto: "#FFFFFF", buscar: (q: string) => `https://www.google.com/search?q=${encodeURIComponent(`${q} D1 Colombia precio`)}` },
  { id: "olimpica", nombre: "Olímpica", color: "#E2001A", texto: "#FFFFFF", buscar: (q: string) => `https://www.olimpica.com/${encodeURIComponent(q)}?_q=${encodeURIComponent(q)}&map=ft` },
  { id: "carulla", nombre: "Carulla", color: "#00843D", texto: "#FFFFFF", buscar: (q: string) => `https://www.carulla.com/s?q=${encodeURIComponent(q)}` },
  { id: "mercadolibre", nombre: "Mercado Libre", color: "#FFE600", texto: "#2D3277", buscar: (q: string) => `https://listado.mercadolibre.com.co/${encodeURIComponent(q.replace(/\s+/g, "-"))}` },
  { id: "homecenter", nombre: "Homecenter", color: "#E3001B", texto: "#FFFFFF", buscar: (q: string) => `https://www.homecenter.com.co/homecenter-co/search?Ntt=${encodeURIComponent(q)}` },
  { id: "rappi", nombre: "Rappi", color: "#FF441F", texto: "#FFFFFF", buscar: (q: string) => `https://www.rappi.com.co/search?query=${encodeURIComponent(q)}` },
  { id: "mapas", nombre: "📍 Tiendas cerca de mí", color: "#1A73E8", texto: "#FFFFFF", buscar: (q: string) => linkMapas(`tienda de ${q}`, "") },
];
