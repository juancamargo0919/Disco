import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { authkitProxy } from "@workos-inc/authkit-nextjs";

const cuentas = authkitProxy();

// "/pulso" es el mensajero de PostHog: los datos pasan por el link de Disco
// para que los bloqueadores no los frenen.
const MENSAJERO = "/pulso";

// midisco.vercel.app es el link corto para las páginas de los clientes (/t/...).
// El resto de Disco (y el inicio de sesión) vive en una sola dirección, para que entrar no falle.
const LINK_CORTO = "midisco.vercel.app";
const DIRECCION_PRINCIPAL = "https://disco-r3vb.vercel.app";

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  const { pathname, search } = request.nextUrl;

  if (request.headers.get("host") === LINK_CORTO && !pathname.startsWith(MENSAJERO) && !pathname.startsWith("/t/")) {
    return NextResponse.redirect(new URL(pathname + search, DIRECCION_PRINCIPAL));
  }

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
  matcher: ["/", "/mi-cuenta", "/mi-espacio", "/mi-espacio/:path*", "/pulso/:path*", "/t/:path*"],
};
