import { handleAuth } from "@workos-inc/authkit-nextjs";
import { darBienvenida } from "@/lib/bienvenida";

// WorkOS devuelve a la persona aquí después de iniciar sesión.
// La primera vez que alguien entra, le mandamos un correo de bienvenida (una sola vez).
export const GET = handleAuth({
  returnPathname: "/mi-espacio",
  onSuccess: async ({ user }) => {
    await darBienvenida(user);
  },
});
