import type { Metadata } from "next";
import type { ReactNode } from "react";
import { connection } from "next/server";
import { Big_Shoulders, Familjen_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const display = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const body = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SORE BERSAMA 2027 · Pendaftaran tiket konser",
    template: "%s · SORE BERSAMA",
  },
  description:
    "Konser sore di Lapangan Banteng, Jakarta, Sabtu 22 Mei 2027. Pilih kategori tiket, isi data pemesan, lalu selesaikan pendaftaran.",
};

/**
 * A nonce CSP is incompatible with a static shell: the nonce is minted per
 * request, so every route renders on demand. Opting out of the static shell
 * check is the documented trade for a strict script-src policy.
 */
export const instant = false;

export default async function RootLayout({ children }: { children: ReactNode }) {
  // The nonce CSP set in proxy.ts only applies to dynamically rendered pages.
  await connection();

  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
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
