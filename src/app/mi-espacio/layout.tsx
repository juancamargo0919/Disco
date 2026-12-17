import type { ReactNode } from "react";
import { AgenteDeVoz } from "@/components/agente-de-voz";

// Todas las pantallas de Mi espacio comparten el socio de marketing.
// Así la conversación sigue aunque cambies de pantalla con el menú.
export default function LayoutMiEspacio({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <AgenteDeVoz />
    </>
  );
}
