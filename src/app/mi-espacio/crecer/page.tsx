import { connection } from "next/server";
import { PaginaEspacio } from "@/components/pagina-espacio";

// Página privada y distinta para cada persona: se arma solo cuando alguien la abre.
export const instant = false;

export default async function CrecerPage() {
  await connection();
  return <PaginaEspacio seccion="crecer" titulo={() => "Haz crecer tu negocio 🚀"} subtitulo="Ideas de productos nuevos y dónde comprar tu materia prima." />;
}
