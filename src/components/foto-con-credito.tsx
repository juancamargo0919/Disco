import Image from "next/image";
import type { Foto } from "@/content/fotos";

// Una foto real con su crédito debajo: autor y licencia, con links a la original.
export function FotoConCredito({ foto, palabraFoto = "Foto" }: { foto: Foto; palabraFoto?: string }) {
  return (
    <figure className="overflow-hidden rounded-3xl border-2 border-black/5 bg-white shadow-sm">
      <div className="relative aspect-[4/3]">
        <Image src={foto.archivo} alt={foto.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
      </div>
      <figcaption className="px-4 py-3">
        <p className="font-bold">{foto.parte}</p>
        <p className="text-xs text-muted">
          {palabraFoto}:{" "}
          <a href={foto.fuente} target="_blank" rel="noreferrer" className="underline">
            {foto.autor}
          </a>{" "}
          ·{" "}
          <a href={foto.licenciaUrl} target="_blank" rel="noreferrer" className="underline">
            {foto.licencia}
          </a>
        </p>
      </figcaption>
    </figure>
  );
}
