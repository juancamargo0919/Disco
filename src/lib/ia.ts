import "server-only";

// Cerebros gratis de OpenRouter, en orden: si uno está ocupado, probamos el siguiente.
const CEREBROS = [
  "google/gemma-4-31b-it:free",
  "google/gemma-4-26b-a4b-it:free",
  "z-ai/glm-5.3:free",
  "openrouter/free",
  "recursive/flint-v1.1:free",
];

type Mensaje = { role: "system" | "user" | "assistant"; content: string };

export type RespuestaIA =
  | { ok: true; texto: string }
  | { ok: false; motivo: "sin-clave" | "cupo" | "ocupado" };

// Le pregunta a la IA gratis. La llave secreta solo se usa aquí, en el servidor.
export async function preguntarIA(
  mensajes: Mensaje[],
  opciones: {
    temperatura?: number;
    limiteMs?: number;
    porIntentoMs?: number;
    // Otra lista de cerebros para este pedido, y cuántas palabras como máximo.
    cerebros?: string[];
    maxTokens?: number;
    sinPensar?: boolean;
  } = {},
): Promise<RespuestaIA> {
  const clave = process.env.OPENROUTER_API_KEY;
  if (!clave) return { ok: false, motivo: "sin-clave" };

  const cuerpo = {
    // Espacio de sobra: algunos modelos "piensan" antes de responder y si no les alcanza, responden vacío.
    max_tokens: opciones.maxTokens ?? 1500,
    reasoning: opciones.sinPensar ? { enabled: false } : { effort: "low", exclude: true },
    temperature: opciones.temperatura ?? 0.6,
    messages: mensajes,
  };
  const limite = opciones.limiteMs ?? 40000;
  const inicio = Date.now();
  // Dos vueltas: los modelos gratis se saturan unos segundos y luego vuelven a responder.
  const orden = opciones.cerebros ?? CEREBROS;
  const intentos = [...orden, ...orden];
  for (const [i, modelo] of intentos.entries()) {
    if (i === orden.length) await new Promise((listo) => setTimeout(listo, 1500));
    const quedan = limite - (Date.now() - inicio);
    if (quedan < 3000) break;
    try {
      const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${clave}`,
          "Content-Type": "application/json",
          "X-Title": "Disco",
        },
        body: JSON.stringify({ ...cuerpo, model: modelo }),
        signal: AbortSignal.timeout(Math.min(opciones.porIntentoMs ?? 15000, quedan)),
      });
      if (!r.ok) {
        const error = (await r.text()).slice(0, 300);
        console.error(`[OpenRouter] ${modelo} →`, r.status, error);
        // Cupo diario de la cuenta agotado: ningún otro cerebro va a funcionar hoy.
        if (r.status === 402 || /per-day|per day|daily/i.test(error)) return { ok: false, motivo: "cupo" };
        continue;
      }
      const datos = await r.json();
      const texto: string | undefined = datos?.choices?.[0]?.message?.content;
      if (texto?.trim()) return { ok: true, texto: texto.trim() };
      console.error(`[OpenRouter] ${modelo} respondió vacío`);
    } catch (e) {
      console.error(`[OpenRouter] ${modelo} no respondió:`, e);
    }
  }
  return { ok: false, motivo: "ocupado" };
}
