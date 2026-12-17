import { connection } from "next/server";
import { PaginaEspacio } from "@/components/pagina-espacio";

// Página privada y distinta para cada persona: se arma solo cuando alguien la abre.
export const instant = false;

export default async function DondeVenderPage() {
  await connection();
  return <PaginaEspacio seccion="vender" titulo={() => "Dónde vender 📍"} subtitulo="Ferias, mercados y lugares para vender, con Google Maps." />;
}
