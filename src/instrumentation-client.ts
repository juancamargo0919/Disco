import posthog from "posthog-js";

// PostHog: el contador de Disco. Cuenta visitas y clics solos.
// Esta clave es pública a propósito: solo sirve para enviar datos, no para leerlos.
const clave = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (clave) {
  posthog.init(clave, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    defaults: "2026-08-30",
    // Privacidad: no guardamos lo que la gente escribe en los formularios.
    session_recording: { maskAllInputs: true },
  });
}
