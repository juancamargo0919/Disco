"use server";

import { cookies } from "next/headers";
import { COOKIE_IDIOMA, type Idioma } from "@/content/idiomas";

// Guarda el idioma elegido en la landing para que la próxima vez salga igual.
export async function guardarIdioma(idioma: Idioma): Promise<void> {
  (await cookies()).set(COOKIE_IDIOMA, idioma === "en" ? "en" : "es", {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
}
