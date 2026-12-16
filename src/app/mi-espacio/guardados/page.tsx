import { connection } from "next/server";
import { PaginaEspacio } from "@/components/pagina-espacio";

// Página privada y distinta para cada persona: se arma solo cuando alguien la abre.
export const instant = false;

export default async function GuardadosPage() {
  await connection();
  return <PaginaEspacio seccion="guardados" titulo={() => "Mis guardados ⭐"} subtitulo="Todo lo que guardaste, en un solo lugar." />;
}
