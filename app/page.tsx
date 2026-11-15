import Link from "next/link";
import { TicketStub } from "@/components/ticket-stub";
import { formatIDR } from "@/lib/format";
import { SERVICE_FEE, TIERS } from "@/lib/rules";

const SCHEDULE = [
  { time: "14.00", label: "Shuttle bus pertama", note: "Dari Stasiun Juanda" },
  { time: "15.00", label: "Gerbang dibuka", note: "Bawa KTP asli" },
  { time: "16.00", label: "Musik mulai", note: "Panggung utama" },
  { time: "22.00", label: "Musik selesai", note: "Shuttle terakhir 22.30" },
];

const FACILITIES = [
  {
    name: "Bazaar",
    body: "Tenant makanan, kopi, dan cetakan lokal buka dari gerbang sampai acara selesai. Ada juga meja kerajinan dari lima studio kecil di Jakarta.",
    note: "Sisi timur",
  },
  {
    name: "Shuttle bus",
    body: "Bus gratis dari Stasiun Juanda dan Halte Gambir, berangkat tiap 20 menit. Bus terakhir meninggalkan lokasi pukul 22.30.",
    note: "Gratis",
  },
  {
    name: "Isi ulang air",
    body: "Dua stasiun air minum di sisi barat dan timur lapangan. Bawa botol kosong, botol kaca tidak diizinkan masuk.",
    note: "Bawa botol",
  },
  {
    name: "Pos kesehatan",
    body: "Tim medis dan ruang laktat di dekat gerbang barat, buka sampai acara selesai.",
    note: "Gerbang barat",
  },
];

const MIN_PRICE = Math.min(...TIERS.map((tier) => tier.price));

export default function Home() {
  return (
    <>
      <section className="border-b border-ink/20">
        <div className="shell grid grid-cols-1 gap-14 pt-14 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:pt-20 lg:pb-24">
          <div className="print-in">
            <h1 className="display text-[clamp(3.6rem,12.5vw,9.5rem)] leading-[0.82]">
              <span className="block">Sore</span>
              <span className="print-offset block text-red">Bersama</span>
            </h1>

            <p className="mt-7 max-w-[46ch] text-[1.0625rem] leading-relaxed text-ink-2">
              Konser sore di Lapangan Banteng, Jakarta Pusat. Gerbang buka pukul 15.00, musik
              mulai 16.00, selesai 22.00.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/register" className="btn btn--red">
                Daftar dan pilih tiket
              </Link>
              <a href="#jadwal" className="link text-[0.9375rem] font-semibold">
                Jadwal dan fasilitas
              </a>
            </div>

            <p className="mt-4 text-sm text-ink-3">
              Tiket mulai {formatIDR(MIN_PRICE)}. Satu pendaftaran untuk satu tiket.
            </p>
          </div>

          <div className="print-in print-in-late relative mx-auto w-full max-w-[380px] lg:mx-0 lg:justify-self-end">
            <div
              aria-hidden="true"
              className="halftone absolute -top-7 right-2 h-44 w-44 text-red opacity-25 lg:-right-6"
            />
            <div className="relative -rotate-[2.5deg]">
              <TicketStub
                heading="Sore Bersama"
                subheading="Admit one · tiket contoh"
                rows={[
                  { label: "Tanggal", value: "22.05.27", strong: true },
                  { label: "Gerbang", value: "15.00" },
                  { label: "Lokasi", value: "Banteng, Jakarta" },
                  { label: "Kategori", value: "7 pilihan" },
                ]}
                serial="002187"
                note="Tiket contoh untuk demo. Nomor seri tidak berlaku."
              />
            </div>
          </div>
        </div>
      </section>

      <section id="jadwal" className="border-b border-ink/20 bg-paper-2">
        <div className="shell py-16 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-10">
            <h2 className="display reveal text-[clamp(2.3rem,5.6vw,4.2rem)] leading-[0.88]">
              Satu sore
              <br />
              di lapangan
            </h2>
            <div className="reveal lg:pb-2">
              <p className="max-w-[42ch] text-ink-2">
                Semua area ada dalam satu lapangan, jadi pindah dari bazaar ke panggung cukup
                jalan kaki. Datang lebih awal kalau ingin dapat posisi depan di area festival.
              </p>
              <a
                className="link mt-4 inline-block text-[0.9375rem] font-semibold"
                href="https://www.google.com/maps/search/?api=1&query=Lapangan+Banteng+Jakarta"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka lokasi di peta
              </a>
            </div>
          </div>

          <dl className="reveal mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/25 pt-6 sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-ink/15">
            {SCHEDULE.map((item) => (
              <div key={item.time} className="sm:px-6 sm:first:pl-0 sm:last:pr-0">
                <dt className="tabular display text-[clamp(2rem,4vw,2.8rem)] leading-none">
                  {item.time}
                </dt>
                <dd className="mt-2.5 text-[0.9375rem] font-medium">{item.label}</dd>
                <dd className="mt-1.5 text-[0.8125rem] text-ink-2">{item.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-ink/20">
        <div className="shell py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display reveal text-[clamp(2rem,4.4vw,3.1rem)] leading-[0.9]">
              Yang ada
              <br />
              di lapangan
            </h2>
            <p className="max-w-[34ch] text-sm text-ink-2">
              Semua fasilitas ini termasuk dalam harga tiket, kecuali yang ditandai lain.
            </p>
          </div>

          <ul className="mt-10 border-t border-ink/25">
            {FACILITIES.map((facility, index) => (
              <li
                key={facility.name}
                className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 border-b border-ink/15 py-6 sm:grid-cols-[3rem_1fr_1.1fr] sm:items-start sm:gap-x-8"
              >
                <span className="tabular text-sm text-ink-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display text-[1.75rem] leading-none">{facility.name}</h3>
                  <p className="mt-2 text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
                    {facility.note}
                  </p>
                </div>
                <p className="col-start-2 max-w-[46ch] text-[0.9375rem] text-ink-2 sm:col-start-3">
                  {facility.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="shell py-16 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-10">
            <h2 className="display reveal text-[clamp(2.3rem,5.6vw,4.2rem)] leading-[0.88] text-paper">
              Tujuh kategori,
              <br />
              satu lapangan
            </h2>
            <div className="reveal lg:pb-2">
              <p className="max-w-[36ch] text-[0.9375rem] text-paper/75">
                Harga di bawah sudah termasuk pajak. Biaya layanan{" "}
                {formatIDR(SERVICE_FEE)} ditambahkan di halaman pembayaran.
              </p>
              <Link href="/register" className="btn btn--red mt-5">
                Pilih tiket sekarang
              </Link>
            </div>
          </div>

          <ul className="reveal mt-12 border-t border-paper/25">
            {TIERS.map((tier) => (
              <li
                key={tier.id}
                className="flex items-baseline justify-between gap-6 border-b border-paper/15 py-3.5"
              >
                <span className="flex items-baseline gap-3">
                  <span className="display text-[1.35rem] leading-none text-paper">
                    {tier.name}
                  </span>
                  <span className="text-[0.7rem] font-semibold tracking-[0.12em] text-paper/70 uppercase">
                    {tier.kind}
                  </span>
                </span>
                <span className="tabular text-[0.9375rem] text-paper">
                  {formatIDR(tier.price)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
