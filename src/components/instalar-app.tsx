"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { producto } from "@/content/producto";

type EventoInstalar = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

const { principal, oscuro } = producto.colores;

// Botón flotante "📲 Instalar Disco". En Android y computador abre el aviso de instalar.
// En iPhone explica cómo: Compartir → "Agregar a pantalla de inicio".
export function InstalarApp() {
  const ruta = usePathname();
  const [evento, setEvento] = useState<EventoInstalar | null>(null);
  const [esIphone, setEsIphone] = useState(false);
  const [ayuda, setAyuda] = useState(false);
  const [oculto, setOculto] = useState(true);

  useEffect(() => {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
    const yaInstalada = window.matchMedia("(display-mode: standalone)").matches;
    const cerrado = localStorage.getItem("disco-instalar-cerrado") === "1";
    if (yaInstalada || cerrado) return;
    const iphone = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const t = setTimeout(() => {
      setEsIphone(iphone);
      if (iphone) setOculto(false);
    }, 0);
    const alPoder = (e: Event) => {
      e.preventDefault();
      setEvento(e as EventoInstalar);
      setOculto(false);
    };
    const alInstalar = () => setOculto(true);
    window.addEventListener("beforeinstallprompt", alPoder);
    window.addEventListener("appinstalled", alInstalar);
    return () => {
      clearTimeout(t);
      window.removeEventListener("beforeinstallprompt", alPoder);
      window.removeEventListener("appinstalled", alInstalar);
    };
  }, []);

  // En las webs de los emprendimientos (/t/...) no se ofrece instalar Disco.
  if (oculto || ruta.startsWith("/t/")) return null;

  const instalar = async () => {
    if (evento) {
      await evento.prompt();
      await evento.userChoice;
      setEvento(null);
      setOculto(true);
    } else {
      setAyuda(true);
    }
  };

  const cerrar = () => {
    localStorage.setItem("disco-instalar-cerrado", "1");
    setOculto(true);
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 flex max-w-[calc(100vw-2rem)] flex-col gap-2">
      {ayuda && esIphone && (
        <div className="rounded-2xl bg-white p-4 text-sm shadow-xl" style={{ color: oscuro }}>
          <p className="font-bold">Instala Disco en tu iPhone 📲</p>
          <ol className="mt-1 list-decimal pl-5">
            <li>Toca el botón Compartir (el cuadrito con la flecha ⬆️).</li>
            <li>Elige &quot;Agregar a pantalla de inicio&quot;.</li>
            <li>Toca &quot;Agregar&quot;. ¡Listo!</li>
          </ol>
        </div>
      )}
      <div className="flex items-center gap-1 rounded-full shadow-lg" style={{ background: principal, color: oscuro }}>
        <button type="button" onClick={instalar} className="rounded-full py-2 pl-4 pr-2 text-sm font-extrabold">
          📲 Instalar Disco
        </button>
        <button type="button" onClick={cerrar} aria-label="Cerrar" className="rounded-full px-3 py-2 text-sm font-bold opacity-70">
          ✕
        </button>
      </div>
    </div>
  );
}
