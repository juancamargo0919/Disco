import { createClient } from "@supabase/supabase-js";

// Conexión a la "memoria" de Disco. Solo se usa en el servidor:
// la clave secreta nunca llega al navegador.
export function supabaseServidor() {
  const url = process.env.SUPABASE_URL;
  const clave = process.env.SUPABASE_SECRET_KEY;
  if (!url || !clave) {
    throw new Error("Faltan SUPABASE_URL o SUPABASE_SECRET_KEY en las variables de entorno.");
  }
  return createClient(url, clave, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
