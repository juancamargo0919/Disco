import { signOut, withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";

// Página privada: solo la ve quien inició sesión.
// Depende de la sesión de cada persona, así que se arma en cada visita.
export const instant = false;

export default async function MiCuenta() {
  const { user } = await withAuth({ ensureSignedIn: true });
  const { principal, secundario, oscuro } = producto.colores;
  const nombre = user.firstName || "emprendedor";

  return (
    <div className="flex min-h-screen flex-col" style={{ color: oscuro }}>
      <header
        className="text-white"
        style={{ background: `linear-gradient(135deg, ${secundario}, ${oscuro})` }}
      >
        <div className="mx-auto flex w-full max-w-4xl items-center justify-between px-6 py-6">
          <a href="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full text-lg"
              style={{ background: principal, color: oscuro }}
            >
              D
            </span>
            {producto.nombre}
          </a>
          <form
            action={async () => {
              "use server";
              // Vuelve a la página de inicio del mismo sitio (computador o Vercel).
              const inicio = new URL("/", process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI).toString();
              await signOut({ returnTo: inicio });
            }}
          >
            <button
              type="submit"
              className="rounded-full border border-white/40 px-5 py-2 text-sm font-semibold transition hover:bg-white/10"
            >
              Cerrar sesión
            </button>
          </form>
        </div>
        <div className="mx-auto w-full max-w-4xl px-6 pb-14 pt-6">
          <h1 className="text-4xl font-extrabold md:text-5xl">¡Hola, {nombre}! 👋</h1>
          <p className="mt-3 text-lg text-white/85">Bienvenido a tu cuenta de Disco.</p>
          <a
            href="/mi-espacio"
            className="mt-6 inline-block rounded-full px-8 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.03]"
            style={{ background: principal, color: oscuro }}
          >
            Ir a Mi espacio →
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">
        <div className="rounded-3xl border-2 p-7" style={{ borderColor: `${secundario}33` }}>
          <h2 className="mb-4 text-2xl font-bold">Mi cuenta</h2>
          <p className="text-muted">Nombre</p>
          <p className="mb-4 text-lg font-semibold">
            {[user.firstName, user.lastName].filter(Boolean).join(" ") || "—"}
          </p>
          <p className="text-muted">Correo</p>
          <p className="text-lg font-semibold">{user.email}</p>
        </div>

        <div className="mt-6 rounded-3xl p-7" style={{ background: `${principal}26` }}>
          <h2 className="mb-2 text-xl font-bold">Todo está en Mi espacio 🚀</h2>
          <p className="text-muted">
            Tu emprendimiento, tus tips personalizados y tus ⭐ favoritos.
          </p>
        </div>
      </main>

      <footer className="mx-auto flex w-full max-w-4xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 {producto.nombre}</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
