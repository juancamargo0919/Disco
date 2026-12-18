import { connection } from "next/server";
import { PaginaEspacio } from "@/components/pagina-espacio";

// Página privada y distinta para cada persona: se arma solo cuando alguien la abre.
export const instant = false;

export default async function ContadorPage() {
  await connection();
  return (
    <PaginaEspacio
      seccion="contador"
      titulo={() => "Mi contador 💰"}
      subtitulo="Anota tus ventas y tus gastos, y Disco te dice cuánto has ganado de verdad."
    />
  );
}
