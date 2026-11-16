import type { Metadata } from "next";
import type { ReactNode } from "react";
import { connection } from "next/server";
import { IBM_Plex_Mono, Manrope, Syne } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const display = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sore Bersama 2027 · Tiket konser",
    template: "%s · Sore Bersama",
  },
  description:
    "Konser sore di Lapangan Banteng, Jakarta, Sabtu 22 Mei 2027. Pilih kategori tiket, isi data pemesan, lalu selesaikan pendaftaran.",
};

export const instant = false;

export default async function RootLayout({ children }: { children: ReactNode }) {
  await connection();

  return (
    <html lang="id" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-[var(--color-accent)] focus:px-4 focus:py-3 focus:font-semibold focus:text-[var(--color-accent-ink)]"
        >
          Lompat ke konten
        </a>
        <SiteHeader />
        <main id="konten" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
