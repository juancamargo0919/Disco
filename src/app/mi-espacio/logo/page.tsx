import { connection } from "next/server";
import { PaginaEspacio } from "@/components/pagina-espacio";

// Página privada y distinta para cada persona: se arma solo cuando alguien la abre.
export const instant = false;

export default async function MiLogoPage() {
  await connection();
  return <PaginaEspacio seccion="logo" titulo={() => "Crea tu logo 🎨"} subtitulo="Disco lo crea por ti, o lo armas tú en 3 pasos." />;
}
