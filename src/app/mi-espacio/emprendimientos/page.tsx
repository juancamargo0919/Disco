import { connection } from "next/server";
import { PaginaEspacio } from "@/components/pagina-espacio";

// Página privada: los emprendimientos de cada persona.
export const instant = false;

export default async function MisEmprendimientosPage() {
  await connection();
  return (
    <PaginaEspacio
      seccion="emprendimientos"
      titulo={() => "Mis emprendimientos 🏪"}
      subtitulo="Maneja varios negocios desde una sola cuenta. Cada uno tiene su logo, su web y sus tips."
    />
  );
}
