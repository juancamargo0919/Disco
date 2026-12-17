import { connection } from "next/server";
import { PaginaEspacio } from "@/components/pagina-espacio";

// Página privada y distinta para cada persona: se arma solo cuando alguien la abre.
export const instant = false;

export default async function ImagenesPage() {
  await connection();
  return <PaginaEspacio seccion="imagenes" titulo={() => "Crea tus imágenes 🖼️"} subtitulo="Anuncios listos para tus redes y tu WhatsApp, gratis." />;
}
