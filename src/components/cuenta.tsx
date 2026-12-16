import { withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";

const { principal, secundario, oscuro } = producto.colores;

// Botones de la cabecera cuando la persona NO ha iniciado sesión.
export function BotonesSinSesion() {
  return (
    <nav className="flex items-center gap-2">
      <a
        href="/sign-in"
        className="rounded-full border border-white/40 px-4 py-2 text-sm font-semibold transition hover:bg-white/10"
      >
        Iniciar sesión
      </a>
      <a
        href="/sign-up"
        className="rounded-full px-4 py-2 text-sm font-bold transition hover:scale-[1.04]"
        style={{ background: principal, color: oscuro }}
      >
        Crear cuenta
      </a>
    </nav>
  );
}

// Revisa si hay sesión y muestra "Mi cuenta" o los botones de entrar.
export async function BotonesCabecera() {
  const { user } = await withAuth();
  if (!user) return <BotonesSinSesion />;
  return (
    <a
      href="/mi-cuenta"
      className="rounded-full px-5 py-2 text-sm font-bold transition hover:scale-[1.04]"
      style={{ background: principal, color: oscuro }}
    >
      Mi cuenta
    </a>
  );
}

// Botón "Empieza": lleva a crear cuenta. Si ya entró, dice "Comienza" y lleva a Mi espacio.
export function BotonEmpieza({
  href = "/sign-up",
  fondo = "amarillo",
  texto = producto.botonPrincipal,
}: {
  href?: string;
  fondo?: "amarillo" | "azul";
  texto?: string;
}) {
  const estilo =
    fondo === "amarillo"
      ? { background: principal, color: oscuro }
      : { background: secundario, color: "#fff" };
  return (
    <a
      href={href}
      className="rounded-full px-9 py-4 text-lg font-extrabold shadow-xl transition hover:scale-[1.04]"
      style={estilo}
    >
      {texto} →
    </a>
  );
}

export async function BotonEmpiezaConSesion({ fondo }: { fondo?: "amarillo" | "azul" }) {
  const { user } = await withAuth();
  if (!user) return <BotonEmpieza fondo={fondo} />;
  return <BotonEmpieza href="/mi-espacio" texto="Comienza" fondo={fondo} />;
}
