import { connection } from "next/server";
import { PaginaEspacio } from "@/components/pagina-espacio";

// Página privada y distinta para cada persona: se arma solo cuando alguien la abre.
export const instant = false;

export default async function ConfiguracionPage() {
  await connection();
  return (
    <PaginaEspacio
      seccion="configuracion"
      titulo={() => "Configuración ⚙️"}
      subtitulo="Ajusta Disco a tu gusto: tu cuenta, tu plan, tus correos, tu moneda y cómo se ve."
    />
  );
}
