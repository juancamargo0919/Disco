import { withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";
import { BotonEmpieza } from "@/components/boton-empieza";
import type { TextosInterfaz } from "@/content/idiomas";

type Textos = Pick<TextosInterfaz, "iniciarSesion" | "crearCuenta" | "miCuenta" | "comienza">;
const enEspanol: Textos = { iniciarSesion: "Iniciar sesión", crearCuenta: "Crear cuenta", miCuenta: "Mi cuenta", comienza: "Comienza" };

const { principal, secundario, oscuro } = producto.colores;

// Botones de la cabecera cuando la persona NO ha iniciado sesión.
export function BotonesSinSesion({ t = enEspanol }: { t?: Textos }) {
  return (
    <nav className="flex items-center gap-2">
      <a
        href="/entrar"
        className="hidden whitespace-nowrap rounded-full border border-white/40 px-3 py-2 min-[420px]:inline-block text-sm font-semibold transition hover:bg-white/10 sm:px-4"
      >
        {t.iniciarSesion}
      </a>
      <a
        href="/entrar"
        className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold transition hover:scale-[1.04] sm:px-4"
        style={{ background: principal, color: oscuro }}
      >
        {t.crearCuenta}
      </a>
    </nav>
  );
}

// Revisa si hay sesión y muestra "Mi cuenta" o los botones de entrar.
export async function BotonesCabecera({ t = enEspanol }: { t?: Textos }) {
  const { user } = await withAuth();
  if (!user) return <BotonesSinSesion t={t} />;
  return (
    <a
      href="/mi-cuenta"
      className="rounded-full px-5 py-2 text-sm font-bold transition hover:scale-[1.04]"
      style={{ background: principal, color: oscuro }}
    >
      {t.miCuenta}
    </a>
  );
}

// Botón "Empieza": lleva a crear cuenta. Si ya entró, dice "Comienza" y lleva a Mi espacio.
export { BotonEmpieza };

export async function BotonEmpiezaConSesion({
  fondo,
  texto,
  t = enEspanol,
}: {
  fondo?: "amarillo" | "azul";
  texto?: string;
  t?: Textos;
}) {
  const { user } = await withAuth();
  if (!user) return <BotonEmpieza fondo={fondo} texto={texto} />;
  return <BotonEmpieza href="/mi-espacio" texto={t.comienza} fondo={fondo} />;
}
