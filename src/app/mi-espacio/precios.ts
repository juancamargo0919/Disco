"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";

// Disco revisa precios reales en supermercados de Colombia que dejan buscar sus productos.
// (D1 y Éxito no lo permiten: para esas quedan los botones que abren su página.)
const tiendas = [
  { nombre: "Carulla", url: "https://www.carulla.com/io/api/catalog_system/pub/products/search", dominio: "carulla.com" },
  { nombre: "Olímpica", url: "https://www.olimpica.com/api/catalog_system/pub/products/search", dominio: "olimpica.com" },
  { nombre: "Jumbo", url: "https://www.jumbocolombia.com/api/catalog_system/pub/products/search", dominio: "jumbocolombia.com" },
];

export type Precio = { tienda: string; producto: string; precio: number; link: string; foto: string | null };

type ProductoTienda = {
  productName?: string;
  link?: string;
  items?: { images?: { imageUrl?: string }[]; sellers?: { commertialOffer?: { Price?: number; IsAvailable?: boolean } }[] }[];
};

function linkSeguro(link: string, dominio: string) {
  try {
    const u = new URL(link);
    return u.protocol === "https:" && u.hostname.endsWith(dominio);
  } catch {
    return false;
  }
}

// Quita tildes y mayúsculas para comparar ("Azúcar" = "azucar").
const normal = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Solo sirve si el nombre del producto EMPIEZA por lo que busca (así "azúcar" no trae "Red Bull sin azúcar").
function esLoQueBusca(nombre: string, q: string) {
  const raiz = normal(q).split(/\s+/)[0].replace(/(es|s)$/, "");
  // La primera palabra del producto que no sea un número (así "2 Cajas organizadoras" también cuenta).
  const primera = normal(nombre).split(/\s+/).find((w) => w && !/^\d/.test(w)) ?? "";
  return raiz.length >= 2 && primera.startsWith(raiz);
}

async function buscarEn(t: (typeof tiendas)[number], q: string): Promise<Precio[]> {
  try {
    const r = await fetch(`${t.url}?ft=${encodeURIComponent(q)}&_from=0&_to=24`, {
      headers: { "User-Agent": "Mozilla/5.0 (Disco)" },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return [];
    const lista = (await r.json()) as ProductoTienda[];
    if (!Array.isArray(lista)) return [];
    const salida: Precio[] = [];
    for (const p of lista) {
      const item = p.items?.[0];
      const oferta = item?.sellers?.[0]?.commertialOffer;
      const precio = Number(oferta?.Price ?? 0);
      const link = String(p.link ?? "");
      if (!p.productName || !oferta?.IsAvailable || !(precio > 0) || !linkSeguro(link, t.dominio) || !esLoQueBusca(p.productName, q)) continue;
      const foto = item?.images?.[0]?.imageUrl ?? null;
      salida.push({
        tienda: t.nombre,
        producto: p.productName.slice(0, 90),
        precio: Math.round(precio),
        link,
        foto: foto && foto.startsWith("https://") ? foto : null,
      });
      if (salida.length >= 3) break;
    }
    return salida;
  } catch {
    return [];
  }
}

// Busca una materia prima en las tiendas y devuelve las opciones, de la más barata a la más cara.
export async function revisarPrecios(materia: string): Promise<Precio[]> {
  await withAuth({ ensureSignedIn: true });
  const q = materia.trim().toLowerCase().slice(0, 40);
  if (!q) return [];
  const resultados = await Promise.all(tiendas.map((t) => buscarEn(t, q)));
  return resultados.flat().sort((a, b) => a.precio - b.precio).slice(0, 9);
}
