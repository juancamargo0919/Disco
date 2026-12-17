import type { ReactNode } from "react";
import { AgenteDeVoz } from "@/components/agente-de-voz";
import { ChatDisco } from "@/components/chat-disco";

// Todas las pantallas de Mi espacio comparten el socio de marketing.
// Así la conversación sigue aunque cambies de pantalla con el menú.
export default function LayoutMiEspacio({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <AgenteDeVoz />
      <ChatDisco />
    </>
  );
}
