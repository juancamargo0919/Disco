import posthog from "posthog-js";

// Los contadores propios de Disco. Nunca mandamos correos ni nombres.
export type EventoDisco = "boton_empieza_tocado" | "formulario_completado" | "tip_guardado";

export function contar(evento: EventoDisco, datos?: Record<string, string>) {
  posthog.capture(evento, datos);
}
