import { handleAuth } from "@workos-inc/authkit-nextjs";
import { supabaseServidor } from "@/lib/supabase";
import { enviarBienvenida } from "@/lib/correo";

// WorkOS devuelve a la persona aquí después de iniciar sesión.
// La primera vez que alguien entra, le mandamos un correo de bienvenida (una sola vez).
export const GET = handleAuth({
  returnPathname: "/mi-espacio",
  onSuccess: async ({ user }) => {
    try {
      // Anotamos que ya le dimos la bienvenida. Si ya estaba anotada, no se repite.
      const { data } = await supabaseServidor()
        .from("bienvenidas")
        .upsert({ user_id: user.id }, { onConflict: "user_id", ignoreDuplicates: true })
        .select("user_id");
      if (data && data.length > 0) {
        const enviado = await enviarBienvenida(user.email, user.firstName);
        // Si no se pudo enviar, la borramos para intentarlo la próxima vez que entre.
        if (!enviado) await supabaseServidor().from("bienvenidas").delete().eq("user_id", user.id);
      }
    } catch {
      // Si algo falla con el correo, la persona igual entra a Disco.
    }
  },
});
