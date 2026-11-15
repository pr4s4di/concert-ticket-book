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
    body: "Tiket tidak dapat dijual kembali, dipindahtangankan, atau dikembalikan, termasuk kalau kamu berhalangan hadir.",
  },
  {
    title: "Bawa KTP asli",
    body: "Petugas memeriksa KTP di gerbang. Kalau data tidak cocok, panitia bisa menolak masuk tanpa pengembalian dana.",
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
    body: "Pengunjung di bawah 12 tahun harus didampingi orang dewasa yang punya tiket sendiri.",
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
    <div className="shell max-w-[760px] py-12 lg:py-16">
      <Link className="link text-sm" href="/register">
        Kembali ke pendaftaran
      </Link>

      <h1 className="display mt-6 text-[clamp(2.4rem,6vw,3.8rem)] leading-[0.9]">
        Ketentuan acara
      </h1>
      <p className="mt-4 max-w-[54ch] text-ink-2">
        Berlaku untuk semua kategori tiket Sore Bersama 2027, Sabtu 22 Mei 2027 di Lapangan
        Banteng, Jakarta Pusat.
      </p>

      <ol className="mt-10 border-t border-ink/25">
        {RULES.map((rule, index) => (
          <li
            key={rule.title}
            className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-ink/15 py-5"
          >
            <span className="tabular text-sm text-ink-3">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="text-[1.0625rem] font-semibold">{rule.title}</h2>
              <p className="mt-1 max-w-[58ch] text-[0.9375rem] text-ink-2">{rule.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-8 text-sm text-ink-2">
        Ada yang mau ditanyakan? Hubungi panitia lewat{" "}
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
