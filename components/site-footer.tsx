import Link from "next/link";

const WA_NUMBER = "6281200001111";
const WA_DISPLAY = "+62 812 0000 1111";
const EMAIL = "halo@sorebersama.id";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--color-line-soft)] bg-[color-mix(in_oklab,var(--color-bg-elev)_70%,transparent)]">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr] md:gap-8">
        <div>
          <p className="kicker">Konser sore Jakarta</p>
          <p className="display mt-2 text-[2.4rem] leading-[0.9]">Sore Bersama</p>
          <p className="mt-3 max-w-[32ch] text-sm text-[var(--color-ink-3)]">
            Sabtu, 22 Mei 2027. Lapangan Banteng, Jakarta Pusat.
          </p>
        </div>

        <div>
          <h2 className="text-[0.9rem] font-semibold text-[var(--color-ink)]">Panitia</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                className="link"
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {WA_DISPLAY}
              </a>
            </li>
            <li>
              <a className="link" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-[0.9rem] font-semibold text-[var(--color-ink)]">Informasi</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link className="link" href="/register">
                Pendaftaran tiket
              </Link>
            </li>
            <li>
              <Link className="link" href="/terms">
                Ketentuan acara
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--color-line-soft)]">
        <div className="shell py-4 text-[0.82rem] leading-relaxed text-[var(--color-ink-2)]">
          <p>
            Situs demo untuk presentasi. Tidak ada transaksi nyata, tidak ada tiket yang
            diterbitkan, dan seluruh data acara masih contoh.
          </p>
        </div>
      </div>
    </footer>
  );
}
