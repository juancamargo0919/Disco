import { connection } from "next/server";
import { PaginaEspacio } from "@/components/pagina-espacio";

// Página privada y distinta para cada persona: se arma solo cuando alguien la abre.
export const instant = false;

export default async function MiWebPage() {
  await connection();
  return <PaginaEspacio seccion="web" titulo={() => "Tu página web 🌐"} subtitulo="Tu propia página para vender por internet, gratis." />;
}
