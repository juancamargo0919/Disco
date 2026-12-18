// Las preferencias de cada cuenta en Disco (pantalla Configuración).
export type Apariencia = "clara" | "oscura" | "auto";

export type Preferencias = {
  correos: boolean;
  moneda: string;
  apariencia: Apariencia;
};

export const preferenciasIniciales: Preferencias = { correos: true, moneda: "COP", apariencia: "clara" };

// La apariencia también va en una cookie para pintar Mi espacio del color correcto desde el primer momento.
export const COOKIE_APARIENCIA = "disco-apariencia";

export function aparienciaValida(v: unknown): Apariencia {
  return v === "oscura" || v === "auto" ? v : "clara";
}

// La clase que pinta Mi espacio en modo oscuro (ver globals.css).
export function claseApariencia(a: Apariencia) {
  return a === "oscura" ? "disco-oscuro" : a === "auto" ? "disco-auto" : "";
}
