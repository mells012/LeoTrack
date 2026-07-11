import type { Metadata } from "next";
import EmotionRegistry from "@/app/providers/EmotionRegistry";
import ThemeProvider from "@/app/providers/ThemeProvider";
import Layout from "@/app/components/Layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "LeoTrack — Seguimiento de lectura",
  description:
    "LeoTrack te ayuda a llevar el registro de los libros que quieres leer y los que ya has terminado.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <EmotionRegistry>
          <ThemeProvider>
            <Layout>{children}</Layout>
          </ThemeProvider>
        </EmotionRegistry>
      </body>
    </html>
  );
}
