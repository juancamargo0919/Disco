"use client";

import { createElement } from "react";
import Script from "next/script";

// El socio de marketing de Disco (agente de voz de ElevenLabs).
// Aparece como un botón flotante abajo a la derecha.
const agenteId = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID;

export function AgenteDeVoz() {
  if (!agenteId) return null;
  return (
    <>
      {createElement("elevenlabs-convai", { "agent-id": agenteId })}
      <Script src="https://unpkg.com/@elevenlabs/convai-widget-embed" strategy="afterInteractive" />
    </>
  );
}
