import { connection } from "next/server";
import { PaginaEspacio } from "@/components/pagina-espacio";

// Página privada y distinta para cada persona: se arma solo cuando alguien la abre.
export const instant = false;

export default async function MiProyectoPage() {
  await connection();
  return <PaginaEspacio seccion="proyecto" titulo={() => "Mi proyecto 🗂️"} subtitulo="Tu logo y tu página web en un solo lugar." />;
}
