import "server-only";
import { supabaseServidor } from "@/lib/supabase";
import { enviarBienvenida } from "@/lib/correo";

// Le da la bienvenida por correo a una persona, una sola vez en la vida.
// Primero anota en Supabase que ya se la dimos; si ya estaba anotada, no hace nada.
export async function darBienvenida(user: { id: string; email: string; firstName: string | null }) {
  try {
    const { data } = await supabaseServidor()
      .from("bienvenidas")
      .upsert({ user_id: user.id }, { onConflict: "user_id", ignoreDuplicates: true })
      .select("user_id");
    if (data && data.length > 0) await enviarBienvenida(user.email, user.firstName);
  } catch {
    // Si algo falla con el correo, la persona igual usa Disco.
  }
}
