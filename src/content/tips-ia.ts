// Tips que crea la IA para cada emprendimiento. Se guardan con la ⭐ junto con su texto.

export type TipIA = { id: string; titulo: string; texto: string };

// Revisa que un tip tenga título y texto cortos (sirve para lo que llega de la IA y del navegador).
export function limpiarTipIA(dato: unknown): Omit<TipIA, "id"> | null {
  if (!dato || typeof dato !== "object") return null;
  const { titulo, texto } = dato as Record<string, unknown>;
  if (typeof titulo !== "string" || typeof texto !== "string") return null;
  const t = titulo.trim().slice(0, 120);
  const x = texto.trim().slice(0, 500);
  return t && x ? { titulo: t, texto: x } : null;
}

// Un id que siempre sale igual para el mismo tip, para poder ponerle y quitarle la ⭐.
export function idDeTipIA(titulo: string, texto: string) {
  let h = 0;
  for (const c of titulo + "|" + texto) h = (Math.imul(31, h) + c.charCodeAt(0)) | 0;
  return `ia-${(h >>> 0).toString(36)}`;
}
