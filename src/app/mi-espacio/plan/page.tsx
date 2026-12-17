import { connection } from "next/server";
import { PaginaEspacio } from "@/components/pagina-espacio";

// Página privada y distinta para cada persona: se arma solo cuando alguien la abre.
export const instant = false;

export default async function MiPlanPage() {
  await connection();
  return <PaginaEspacio seccion="plan" titulo={() => "Mi plan 💳"} subtitulo="Empieza gratis y pásate a Disco Pro cuando quieras crecer más." />;
}
