"use server";

import { randomBytes } from "node:crypto";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { supabaseServidor } from "@/lib/supabase";
import { leerPlan } from "@/lib/datos";

const maxBytes = 1.5 * 1024 * 1024;

// Sube la foto de un producto (tomada con la cámara) y devuelve su link público.
// Solo con Disco Pro. La foto llega ya pequeña (JPG) desde el navegador.
export async function subirFotoProducto(datos: FormData): Promise<string> {
  const { user } = await withAuth({ ensureSignedIn: true });
  if (!(await leerPlan(user.id)).esPro) throw new Error("Necesitas Disco Pro para esto.");
  const foto = datos.get("foto");
  if (!(foto instanceof File) || foto.type !== "image/jpeg" || foto.size === 0 || foto.size > maxBytes) {
    throw new Error("Esa foto no sirve. Intenta con otra.");
  }
  // El nombre del archivo es al azar: no dice de quién es la foto.
  const ruta = `${randomBytes(16).toString("hex")}.jpg`;
  const supabase = supabaseServidor();
  const { error } = await supabase.storage
    .from("fotos-web")
    .upload(ruta, Buffer.from(await foto.arrayBuffer()), { contentType: "image/jpeg", upsert: false });
  if (error) throw error;
  return supabase.storage.from("fotos-web").getPublicUrl(ruta).data.publicUrl;
}
