import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line-soft)] bg-[color-mix(in_oklab,var(--color-bg)_78%,transparent)] backdrop-blur-md">
      <div className="shell flex items-center justify-between gap-4 py-3.5">
        <Link
          href="/"
          className="display text-[1.35rem] leading-none tracking-[-0.04em] text-[var(--color-ink)] sm:text-[1.55rem]"
          aria-label="Sore Bersama, ke halaman utama"
        >
          Sore <span className="text-[var(--color-accent)]">Bersama</span>
        </Link>
        <div className="flex items-center gap-3 text-right">
          <p className="hidden text-[0.78rem] text-[var(--color-ink-3)] sm:block">
            Sabtu, 22 Mei 2027
          </p>
          <span className="rounded-full border border-[var(--color-line)] bg-[var(--color-bg-elev)] px-3 py-1 text-[0.75rem] font-medium text-[var(--color-ink-2)]">
            Lapangan Banteng
          </span>
        </div>
      </div>
    </header>
  );
}
