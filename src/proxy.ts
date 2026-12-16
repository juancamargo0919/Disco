import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { authkitProxy } from "@workos-inc/authkit-nextjs";

const cuentas = authkitProxy();

// "/pulso" es el mensajero de PostHog: los datos pasan por el link de Disco
// para que los bloqueadores no los frenen.
const MENSAJERO = "/pulso";

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  const { pathname, search } = request.nextUrl;

  if (pathname.startsWith(MENSAJERO)) {
    const ruta = pathname.slice(MENSAJERO.length) || "/";
    const host =
      ruta.startsWith("/static/") || ruta.startsWith("/array/")
        ? "us-assets.i.posthog.com"
        : "us.i.posthog.com";
    const headers = new Headers(request.headers);
    headers.set("host", host);
    // Privacidad: nunca le pasamos a PostHog las cookies de la sesión.
    headers.delete("cookie");
    return NextResponse.rewrite(new URL(ruta + search, `https://${host}`), {
      request: { headers },
    });
  }

  return cuentas(request, event);
}

export const config = {
  matcher: ["/", "/mi-cuenta", "/mi-espacio", "/mi-espacio/:path*", "/pulso/:path*"],
};
