import posthog from "posthog-js";

// Los contadores propios de Disco. Nunca mandamos correos ni nombres.
export type EventoDisco =
  | "boton_empieza_tocado"
  | "formulario_completado"
  | "tip_guardado"
  | "precios_revisados"
  | "pago_demo"
  | "web_compartida"
  | "movimiento_anotado"
  | "llego_desde_web_cliente"
  | "idioma_cambiado"
  | "foto_producto_subida"
  | "logo_elegido"
  | "logo_descargado"
  | "imagen_descargada"
  | "web_publicada"
  | "prueba_pro_activada"
  | "tips_ia_creados";

export function contar(evento: EventoDisco, datos?: Record<string, string>) {
  posthog.capture(evento, datos);
}
