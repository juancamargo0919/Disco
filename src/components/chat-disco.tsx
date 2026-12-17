"use client";

import { useRef, useState, useTransition } from "react";
import { producto } from "@/content/producto";
import { preguntarADisco, type MensajeChat } from "@/app/mi-espacio/chat";

const saludo =
  "¡Hola! Soy Dani, el chat de Disco ✍️. Escríbeme tu duda sobre tu emprendimiento o sobre cómo usar Disco y te respondo cortico.";

// Preguntas rápidas: lo que más piden los emprendedores. Un toque y Dani responde.
const rapidas = [
  "🛒 Ayúdame a vender en internet",
  "🛵 ¿Cómo vendo por Rappi o Uber Eats?",
  "📱 Ayúdame con mis redes y videos",
  "📣 Ayúdame a crear publicidad",
  "💡 Dame ideas de productos nuevos",
  "🧺 ¿Dónde compro mi materia prima?",
];

// Chat por texto con IA gratis (OpenRouter). Abajo a la izquierda, para no chocar con Sofía.
export function ChatDisco() {
  const { principal, secundario, oscuro } = producto.colores;
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<MensajeChat[]>([{ rol: "disco", texto: saludo }]);
  const [texto, setTexto] = useState("");
  const [pensando, iniciar] = useTransition();
  const lista = useRef<HTMLDivElement>(null);

  function enviar(rapida?: string) {
    const pregunta = (rapida ?? texto).trim();
    if (!pregunta || pensando) return;
    const nuevos: MensajeChat[] = [...mensajes, { rol: "yo", texto: pregunta }];
    setMensajes(nuevos);
    setTexto("");
    iniciar(async () => {
      const respuesta = await preguntarADisco(nuevos.slice(1));
      setMensajes((m) => [...m, { rol: "disco", texto: respuesta }]);
      setTimeout(() => lista.current?.scrollTo({ top: lista.current.scrollHeight, behavior: "smooth" }), 50);
    });
  }

  if (!abierto) {
    return (
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="fixed bottom-5 left-5 z-40 rounded-full px-5 py-3 font-extrabold shadow-lg transition hover:scale-105"
        style={{ background: principal, color: oscuro }}
      >
        ✍️ Escríbele a Dani
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-5 left-5 z-40 flex h-[460px] w-[min(360px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
      style={{ color: oscuro }}
    >
      <div className="flex items-center justify-between px-5 py-3 text-white" style={{ background: secundario }}>
        <span className="font-extrabold">✍️ Dani · chat de Disco</span>
        <button type="button" onClick={() => setAbierto(false)} aria-label="Cerrar chat" className="text-xl">
          ✕
        </button>
      </div>
      <div ref={lista} className="flex flex-1 flex-col gap-2 overflow-y-auto p-4">
        {mensajes.map((m, i) => (
          <p
            key={i}
            className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2 text-sm ${m.rol === "yo" ? "self-end" : "self-start"}`}
            style={m.rol === "yo" ? { background: secundario, color: "#fff" } : { background: `${principal}33` }}
          >
            {m.texto}
          </p>
        ))}
        {mensajes.length === 1 && !pensando && (
          <div className="mt-1 flex flex-wrap gap-2">
            {rapidas.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => enviar(r)}
                className="rounded-full border-2 px-3 py-1 text-left text-xs font-bold transition hover:scale-105"
                style={{ borderColor: secundario, color: secundario }}
              >
                {r}
              </button>
            ))}
          </div>
        )}
        {pensando && <p className="self-start text-sm text-muted">Dani está escribiendo…</p>}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          enviar();
        }}
        className="flex gap-2 border-t border-border p-3"
      >
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          maxLength={500}
          placeholder="Escribe tu pregunta…"
          className="flex-1 rounded-full border-2 border-border px-4 py-2 text-sm outline-none"
        />
        <button
          type="submit"
          disabled={pensando || !texto.trim()}
          className="rounded-full px-4 font-extrabold disabled:opacity-50"
          style={{ background: principal, color: oscuro }}
        >
          ➤
        </button>
      </form>
    </div>
  );
}
