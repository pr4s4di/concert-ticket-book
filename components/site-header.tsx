import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/20 bg-paper">
      <div className="shell flex items-center justify-between gap-4 py-3">
        <Link
          href="/"
          className="display py-1 text-[1.6rem] leading-none"
          aria-label="Sore Bersama, ke halaman utama"
        >
          Sore Bersama
        </Link>
        <p className="text-[0.8125rem] text-ink-2">
          <span className="hidden sm:inline">Sabtu, 22 Mei 2027 · </span>Lapangan Banteng
        </p>
      </div>
    </header>
  );
}
