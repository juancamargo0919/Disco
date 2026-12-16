import { authkitProxy } from "@workos-inc/authkit-nextjs";

// El "portero": revisa la sesión de cada persona en estas páginas.
export default authkitProxy();

export const config = { matcher: ["/", "/mi-cuenta", "/mi-espacio"] };
