import { connection } from "next/server";
import { PaginaEspacio } from "@/components/pagina-espacio";

// Página privada y distinta para cada persona: se arma solo cuando alguien la abre.
export const instant = false;

// Pantalla principal de Mi espacio: el formulario y los tips.
export default async function MisTipsPage() {
  await connection();
  return (
    <PaginaEspacio
      seccion="tips"
      titulo={(nombre) => `¡Hola, ${nombre}! 👋`}
      subtitulo="Este es tu espacio para hacer crecer tu emprendimiento."
    />
  );
}
