import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

// Los clientes de un emprendimiento entran con su cuenta y vuelven a la misma página.
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pagina = /^[a-z0-9-]{1,50}$/.test(slug) ? `/t/${slug}` : "/";
  redirect(await getSignInUrl({ returnTo: pagina }));
}
