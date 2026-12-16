import { handleAuth } from "@workos-inc/authkit-nextjs";

// WorkOS devuelve a la persona aquí después de iniciar sesión.
export const GET = handleAuth({ returnPathname: "/mi-espacio" });
