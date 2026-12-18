"use client";

import { useEffect, useRef, useState } from "react";
import { producto } from "@/content/producto";

const { principal, secundario, oscuro } = producto.colores;

// Achica la foto (máximo 1000 px) y la vuelve JPG liviano, para que suba rápido.
async function achicar(origen: CanvasImageSource, ancho: number, alto: number): Promise<Blob> {
  const escala = Math.min(1, 1000 / Math.max(ancho, alto));
  const lienzo = document.createElement("canvas");
  lienzo.width = Math.round(ancho * escala);
  lienzo.height = Math.round(alto * escala);
  lienzo.getContext("2d")!.drawImage(origen, 0, 0, lienzo.width, lienzo.height);
  for (const calidad of [0.82, 0.7, 0.55]) {
    const blob = await new Promise<Blob | null>((ok) => lienzo.toBlob(ok, "image/jpeg", calidad));
    if (blob && blob.size < 900_000) return blob;
  }
  throw new Error("La foto quedó muy pesada.");
}

// Ventana para tomar la foto de un producto con la cámara (o elegir una del celular).
// Devuelve la foto lista (JPG pequeño) con alListo.
export function CamaraFoto({
  producto: nombreProducto,
  alListo,
  alCerrar,
}: {
  producto: string;
  alListo: (foto: Blob) => void;
  alCerrar: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const flujo = useRef<MediaStream | null>(null);
  const [frente, setFrente] = useState(false);
  const [tomada, setTomada] = useState<{ blob: Blob; url: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Prende la cámara (la de atrás por defecto). Se apaga al cerrar.
  useEffect(() => {
    if (tomada) return;
    let cancelado = false;
    const apagar = () => flujo.current?.getTracks().forEach((t) => t.stop());
    navigator.mediaDevices
      ?.getUserMedia({ video: { facingMode: frente ? "user" : "environment" }, audio: false })
      .then((s) => {
        if (cancelado) return s.getTracks().forEach((t) => t.stop());
        flujo.current = s;
        if (video.current) video.current.srcObject = s;
      })
      .catch(() => {
        if (!cancelado) setError("No pudimos prender la cámara. Dale permiso en tu navegador o elige una foto de tu celular.");
      });
    if (!navigator.mediaDevices) {
      setTimeout(() => setError("Este navegador no deja usar la cámara. Elige una foto de tu celular."), 0);
    }
    return () => {
      cancelado = true;
      apagar();
    };
  }, [frente, tomada]);

  useEffect(() => () => {
    if (tomada) URL.revokeObjectURL(tomada.url);
  }, [tomada]);

  const tomar = async () => {
    const v = video.current;
    if (!v || !v.videoWidth) return;
    try {
      const blob = await achicar(v, v.videoWidth, v.videoHeight);
      setTomada({ blob, url: URL.createObjectURL(blob) });
    } catch {
      setError("No pudimos tomar la foto. Intenta otra vez.");
    }
  };

  const elegirArchivo = async (archivo: File | undefined) => {
    if (!archivo || !archivo.type.startsWith("image/")) return;
    try {
      const imagen = await createImageBitmap(archivo);
      const blob = await achicar(imagen, imagen.width, imagen.height);
      setTomada({ blob, url: URL.createObjectURL(blob) });
      setError(null);
    } catch {
      setError("Esa foto no sirve. Intenta con otra.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={alCerrar}>
      <div
        className="flex w-full max-w-md flex-col gap-4 rounded-3xl bg-white p-5"
        style={{ color: oscuro }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={`Foto de ${nombreProducto}`}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-extrabold">📷 Foto de {nombreProducto || "tu producto"}</h3>
          <button type="button" onClick={alCerrar} aria-label="Cerrar" className="text-2xl">
            ✕
          </button>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black">
          {tomada ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={tomada.url} alt="Tu foto" className="h-full w-full object-cover" />
          ) : (
            <video ref={video} autoPlay playsInline muted className="h-full w-full object-cover" />
          )}
          {error && !tomada && (
            <p className="absolute inset-0 flex items-center justify-center p-6 text-center font-semibold text-white">{error}</p>
          )}
        </div>

        {tomada ? (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTomada(null)}
              className="flex-1 rounded-full border-2 px-4 py-3 font-bold"
              style={{ borderColor: `${secundario}33` }}
            >
              🔄 Repetir
            </button>
            <button
              type="button"
              onClick={() => alListo(tomada.blob)}
              className="flex-1 rounded-full px-4 py-3 font-extrabold"
              style={{ background: principal, color: oscuro }}
            >
              ✅ Usar esta foto
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFrente((f) => !f)}
              aria-label="Cambiar de cámara"
              className="rounded-full border-2 px-4 py-3 font-bold"
              style={{ borderColor: `${secundario}33` }}
            >
              🔁
            </button>
            <button
              type="button"
              onClick={tomar}
              disabled={!!error}
              className="flex-1 rounded-full px-4 py-3 text-lg font-extrabold text-white disabled:opacity-50"
              style={{ background: secundario }}
            >
              📸 Tomar foto
            </button>
          </div>
        )}

        <label className="cursor-pointer text-center text-sm font-bold underline opacity-70">
          o elegir una foto de tu celular
          <input type="file" accept="image/*" className="hidden" onChange={(e) => elegirArchivo(e.target.files?.[0])} />
        </label>
        <p className="text-center text-xs opacity-60">Toma la foto con buena luz y el producto en el centro ✨</p>
      </div>
    </div>
  );
}
