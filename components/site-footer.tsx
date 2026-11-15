import Link from "next/link";

const WA_NUMBER = "6281200001111";
const WA_DISPLAY = "+62 812 0000 1111";
const EMAIL = "halo@sorebersama.id";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/20 bg-paper-2">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr] md:gap-8">
        <div>
          <p className="display text-[2.6rem] leading-[0.9]">Sore Bersama</p>
          <p className="mt-3 max-w-[30ch] text-sm text-ink-2">
            Sabtu, 22 Mei 2027. Lapangan Banteng, Jakarta Pusat.
          </p>
        </div>

        <div>
          <h2 className="text-[0.875rem] font-semibold">Panitia</h2>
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
          <h2 className="text-[0.875rem] font-semibold">Informasi</h2>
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

      <div className="border-t border-ink/15">
        <div className="shell py-4 text-[0.8125rem] leading-relaxed text-ink-2">
          <p>
            Situs demo untuk presentasi. Tidak ada transaksi nyata, tidak ada tiket yang
            diterbitkan, dan seluruh data acara masih contoh.
          </p>
        </div>
      </div>
    </footer>
  );
}
