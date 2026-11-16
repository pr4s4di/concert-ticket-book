import Link from "next/link";
import { TicketStub } from "@/components/ticket-stub";
import { formatIDR } from "@/lib/format";
import { SERVICE_FEE, TIERS } from "@/lib/rules";

const SCHEDULE = [
  { time: "14.00", label: "Shuttle pertama", note: "Dari Stasiun Juanda, tiap 20 menit" },
  { time: "15.00", label: "Gerbang dibuka", note: "Tunjukkan KTP asli dan kode pesanan" },
  { time: "16.00", label: "Musik mulai", note: "Panggung utama di Lapangan Banteng" },
  { time: "22.00", label: "Acara selesai", note: "Shuttle terakhir berangkat pukul 22.30" },
];

const FACILITIES = [
  {
    name: "Bazaar kuliner",
    body: "Tenant makanan, kopi, dan cetakan lokal dari gerbang sampai acara selesai. Area makan ada di sisi timur lapangan.",
  },
  {
    name: "Shuttle bus",
    body: "Bus gratis dari Stasiun Juanda dan Halte Gambir, berangkat setiap 20 menit. Bus terakhir pulang pukul 22.30.",
  },
  {
    name: "Stasiun isi ulang air",
    body: "Dua titik isi ulang di sisi barat dan timur. Bawa botol kosong, botol kaca tidak diizinkan masuk.",
  },
  {
    name: "Pos kesehatan",
    body: "Tim medis dan ruang laktasi di dekat gerbang barat, aktif selama acara berlangsung.",
  },
];

const MIN_PRICE = Math.min(...TIERS.map((tier) => tier.price));

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--color-line-soft)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-50"
          style={{
            background:
              "radial-gradient(700px 320px at 70% 20%, color-mix(in oklab, var(--color-accent) 22%, transparent), transparent 60%)",
          }}
        />
        <div className="shell grid grid-cols-1 gap-12 pb-16 pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:gap-10 lg:pb-24 lg:pt-20">
          <div className="print-in">
            <p className="kicker">Sabtu, 22 Mei 2027 · Lapangan Banteng, Jakarta</p>
            <h1 className="display mt-4 text-[clamp(3.2rem,11vw,8.5rem)] text-[var(--color-ink)]">
              Sore
              <span className="block bg-gradient-to-r from-[var(--color-accent)] to-[oklch(0.9_0.1_95)] bg-clip-text text-transparent">
                Bersama
              </span>
            </h1>
            <p className="mt-6 max-w-[48ch] text-[1.05rem] leading-relaxed text-[var(--color-ink-2)]">
              Konser sore satu hari di ruang terbuka Lapangan Banteng. Gerbang buka pukul 15.00,
              musik mulai 16.00, dan berakhir pukul 22.00.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/register" className="btn btn--red">
                Daftar dan pilih tiket
              </Link>
              <a href="#jadwal" className="link text-[0.95rem] font-semibold">
                Lihat jadwal acara
              </a>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-4 sm:max-w-xl sm:grid-cols-3">
              <div className="panel rounded-2xl p-4">
                <dt className="text-[0.72rem] font-semibold tracking-[0.12em] text-[var(--color-ink-3)] uppercase">
                  Mulai dari
                </dt>
                <dd className="tabular mt-1 text-lg font-semibold text-[var(--color-ink)]">
                  {formatIDR(MIN_PRICE)}
                </dd>
              </div>
              <div className="panel rounded-2xl p-4">
                <dt className="text-[0.72rem] font-semibold tracking-[0.12em] text-[var(--color-ink-3)] uppercase">
                  Kategori
                </dt>
                <dd className="mt-1 text-lg font-semibold text-[var(--color-ink)]">
                  {TIERS.length} pilihan
                </dd>
              </div>
              <div className="panel col-span-2 rounded-2xl p-4 sm:col-span-1">
                <dt className="text-[0.72rem] font-semibold tracking-[0.12em] text-[var(--color-ink-3)] uppercase">
                  Biaya layanan
                </dt>
                <dd className="tabular mt-1 text-lg font-semibold text-[var(--color-ink)]">
                  {formatIDR(SERVICE_FEE)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="print-in print-in-late relative mx-auto w-full max-w-[390px] lg:mx-0 lg:justify-self-end">
            <div
              aria-hidden="true"
              className="halftone absolute -right-4 -top-8 h-40 w-40 text-[var(--color-accent)] opacity-20"
            />
            <div className="relative rotate-[1.5deg]">
              <TicketStub
                heading="Sore Bersama"
                subheading="Contoh tiket masuk"
                rows={[
                  { label: "Tanggal", value: "22 Mei 2027", strong: true },
                  { label: "Gerbang", value: "15.00 WIB" },
                  { label: "Lokasi", value: "Lapangan Banteng" },
                  { label: "Akses", value: "1 orang, 1 tiket" },
                ]}
                serial="002187"
                note="Contoh tampilan untuk demo. Kode ini tidak berlaku di gerbang."
              />
            </div>
          </div>
        </div>
      </section>

      <section id="jadwal" className="border-b border-[var(--color-line-soft)]">
        <div className="shell py-16 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div className="reveal">
              <p className="kicker">Rundown hari acara</p>
              <h2 className="display mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[0.95]">
                Datang sore, pulang dengan jadwal yang jelas
              </h2>
            </div>
            <div className="reveal lg:pb-1">
              <p className="max-w-[46ch] text-[var(--color-ink-2)]">
                Semua area berada dalam satu lapangan. Pindah dari bazaar ke panggung cukup jalan
                kaki. Jika ingin posisi depan di area festival, datang lebih awal.
              </p>
              <a
                className="link mt-4 inline-block text-[0.95rem] font-semibold"
                href="https://www.google.com/maps/search/?api=1&query=Lapangan+Banteng+Jakarta"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka lokasi di peta
              </a>
            </div>
          </div>

          <ol className="reveal mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SCHEDULE.map((item) => (
              <li key={item.time} className="panel rounded-2xl p-5">
                <p className="tabular display text-[2rem] leading-none text-[var(--color-accent)]">
                  {item.time}
                </p>
                <p className="mt-3 text-[1rem] font-semibold text-[var(--color-ink)]">{item.label}</p>
                <p className="mt-1.5 text-[0.88rem] leading-relaxed text-[var(--color-ink-3)]">{item.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-[var(--color-line-soft)] bg-[color-mix(in_oklab,var(--color-bg-elev)_45%,transparent)]">
        <div className="shell py-16 lg:py-24">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">Fasilitas lapangan</p>
              <h2 className="display mt-3 text-[clamp(2rem,4.4vw,3.4rem)] leading-[0.95]">
                Yang tersedia di area acara
              </h2>
            </div>
            <p className="max-w-[36ch] text-sm text-[var(--color-ink-3)]">
              Fasilitas di bawah sudah termasuk dalam pengalaman acara, kecuali pembelian di tenant.
            </p>
          </div>

          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {FACILITIES.map((facility, index) => (
              <li key={facility.name} className="panel reveal rounded-3xl p-6">
                <div className="flex items-start gap-4">
                  <span className="tabular mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-full border border-[var(--color-line)] text-xs font-semibold text-[var(--color-accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[1.2rem] font-semibold leading-tight text-[var(--color-ink)]">
                      {facility.name}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--color-ink-3)]">
                      {facility.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-[color-mix(in_oklab,var(--color-accent)_12%,transparent)] to-transparent"
        />
        <div className="shell py-16 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div className="reveal">
              <p className="kicker">Kategori tiket</p>
              <h2 className="display mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[0.95]">
                Pilih area duduk atau berdiri sesuai cara kamu menikmati konser
              </h2>
            </div>
            <div className="reveal lg:pb-1">
              <p className="max-w-[44ch] text-[var(--color-ink-2)]">
                Harga di bawah sudah termasuk pajak. Biaya layanan {formatIDR(SERVICE_FEE)} akan
                ditambahkan saat ringkasan pembayaran.
              </p>
              <Link href="/register" className="btn btn--red mt-5">
                Mulai pilih tiket
              </Link>
            </div>
          </div>

          <ul className="reveal mt-10 grid gap-3 sm:grid-cols-2">
            {TIERS.map((tier) => (
              <li
                key={tier.id}
                className="panel flex items-center justify-between gap-4 rounded-2xl px-5 py-4"
              >
                <div className="min-w-0">
                  <p className="display text-[1.4rem] leading-none text-[var(--color-ink)]">
                    {tier.name}
                  </p>
                  <p className="mt-1 text-[0.72rem] font-semibold tracking-[0.14em] text-[var(--color-ink-3)] uppercase">
                    {tier.kind}
                  </p>
                </div>
                <p className="tabular text-[1rem] font-semibold text-[var(--color-accent)]">
                  {formatIDR(tier.price)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
