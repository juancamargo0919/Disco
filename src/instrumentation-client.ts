import posthog from "posthog-js";

// PostHog: el contador de Disco. Cuenta visitas y clics solos.
// Esta clave es pública a propósito: solo sirve para enviar datos, no para leerlos.
const clave = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (clave) {
  posthog.init(clave, {
    // Los datos pasan por el link de Disco (ver src/proxy.ts).
    api_host: "/pulso",
    ui_host: "https://us.posthog.com",
    defaults: "2026-08-30",
    // Privacidad: no guardamos lo que la gente escribe en los formularios.
    session_recording: { maskAllInputs: true },
  });
}
