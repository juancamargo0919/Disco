import type { MetadataRoute } from "next";
import { producto } from "@/content/producto";

// La "ficha" de la app: con esto el celular deja instalar Disco en la pantalla de inicio.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: producto.nombre,
    short_name: producto.nombre,
    description: producto.titulo,
    lang: "es",
    start_url: "/mi-espacio",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: producto.colores.secundario,
    icons: [
      { src: "/icono-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icono-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icono-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
