import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import { JuegoProvider } from "@/state/JuegoContext";
import { LogosFooter } from "@/components/shared/Logos";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CEA Armenia — Adivina el salario de la multa",
  description: "Juego educativo de infracciones viales colombianas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${syne.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-dm">
        <JuegoProvider>{children}</JuegoProvider>

        <footer className="mt-auto py-6 px-4 text-center border-t border-gray-100">
          <p className="text-gray-500 font-medium text-sm mb-3">
            💛 Colaboración voluntaria
          </p>
          <LogosFooter />
          <p className="mt-3 text-xs text-gray-400">
            Tu apoyo ayuda a mantener estos espacios de aprendizaje vial
          </p>
        </footer>
      </body>
    </html>
  );
}
