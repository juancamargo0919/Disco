import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { producto } from "@/content/producto";
import { InstalarApp } from "@/components/instalar-app";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: producto.nombre,
  description: producto.titulo,
  appleWebApp: { capable: true, title: producto.nombre, statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: producto.colores.secundario };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <InstalarApp />
      </body>
    </html>
  );
}
