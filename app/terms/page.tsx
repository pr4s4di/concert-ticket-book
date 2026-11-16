import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ketentuan acara",
  description:
    "Aturan pendaftaran, barang bawaan, jam masuk, dan penggunaan data pemesan untuk Sore Bersama 2027.",
};

const RULES = [
  {
    title: "Satu tiket, satu NIK",
    body: "Satu NIK hanya bisa dipakai untuk satu pendaftaran. Nama di tiket harus sama dengan nama di KTP.",
  },
  {
    title: "Tiket tidak bisa dipindahtangankan",
    body: "Tiket tidak dapat dijual kembali, dipindahtangankan, atau dikembalikan, termasuk jika kamu berhalangan hadir.",
  },
  {
    title: "Bawa KTP asli",
    body: "Petugas memeriksa KTP di gerbang. Jika data tidak cocok, panitia bisa menolak masuk tanpa pengembalian dana.",
  },
  {
    title: "Jam masuk",
    body: "Gerbang dibuka pukul 15.00 dan ditutup pukul 21.00. Setelah pukul 21.00 tidak ada pintu masuk yang dibuka.",
  },
  {
    title: "Acara berlangsung hujan atau panas",
    body: "Tidak ada pengembalian tiket karena cuaca. Bawa jas hujan, payung tidak diizinkan masuk area panggung.",
  },
  {
    title: "Anak dan pendamping",
    body: "Pengunjung di bawah 12 tahun harus didampingi orang dewasa yang memiliki tiket sendiri.",
  },
  {
    title: "Barang bawaan",
    body: "Botol kaca, makanan dan minuman dari luar, senjata tajam, dan drone tidak diizinkan. Tas diperiksa di gerbang.",
  },
  {
    title: "Data pemesan",
    body: "Data dipakai untuk verifikasi tiket dan kontak darurat. Di situs demo ini data hanya tersimpan di tab browser dan hilang saat tab ditutup.",
  },
];

export default function TermsPage() {
  return (
    <div className="shell max-w-[820px] py-12 lg:py-16">
      <Link className="link text-sm" href="/register">
        Kembali ke pendaftaran
      </Link>

      <p className="kicker mt-8">Informasi penting</p>
      <h1 className="display mt-3 text-[clamp(2.4rem,6vw,4rem)] leading-[0.92]">
        Ketentuan acara
      </h1>
      <p className="mt-4 max-w-[56ch] text-[var(--color-ink-2)]">
        Berlaku untuk semua kategori tiket Sore Bersama 2027, Sabtu 22 Mei 2027 di Lapangan
        Banteng, Jakarta Pusat.
      </p>

      <ol className="mt-10 grid gap-3">
        {RULES.map((rule, index) => (
          <li key={rule.title} className="panel rounded-2xl p-5">
            <div className="flex gap-4">
              <span className="tabular mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-full border border-[var(--color-line)] text-xs font-semibold text-[var(--color-accent)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-[1.05rem] font-semibold text-[var(--color-ink)]">{rule.title}</h2>
                <p className="mt-1.5 max-w-[60ch] text-[0.95rem] leading-relaxed text-[var(--color-ink-2)]">
                  {rule.body}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-8 text-sm text-[var(--color-ink-2)]">
        Ada pertanyaan? Hubungi panitia lewat{" "}
        <a
          className="link"
          href="https://wa.me/6281200001111"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>{" "}
        atau{" "}
        <a className="link" href="mailto:halo@sorebersama.id">
          halo@sorebersama.id
        </a>
        .
      </p>
    </div>
  );
}
