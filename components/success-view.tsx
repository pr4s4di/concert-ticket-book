"use client";

import { useState } from "react";
import Link from "next/link";
import { StepRail } from "@/components/step-rail";
import { TicketStub } from "@/components/ticket-stub";
import { readOrder } from "@/lib/booking";
import { formatIDR } from "@/lib/format";
import { findTier } from "@/lib/rules";
import { useSessionValue } from "@/lib/use-session";

export function SuccessView() {
  const order = useSessionValue(readOrder);
  const [copyState, setCopyState] = useState<"idle" | "done" | "failed">("idle");

  const tier = order ? findTier(order.tierId) : undefined;

  if (order === undefined) {
    return (
      <div className="shell py-12">
        <StepRail current={3} />
        <p className="mt-10 text-[var(--color-ink-2)]">Memuat bukti pendaftaran dari tab ini...</p>
      </div>
    );
  }

  if (order === null || !tier) {
    return (
      <div className="shell py-12">
        <StepRail current={3} />
        <div className="panel mt-10 max-w-[56ch] rounded-3xl p-6 sm:p-8">
          <p className="kicker">Langkah 3</p>
          <h1 className="display mt-3 text-[clamp(2.2rem,5.5vw,3.4rem)] leading-[0.92]">
            Belum ada pendaftaran
          </h1>
          <p className="mt-4 text-[var(--color-ink-2)]">
            Tab ini belum menyimpan pesanan. Jika kamu baru menyelesaikan pembayaran di tab lain,
            bukti pendaftaran hanya tersedia di tab tersebut.
          </p>
          <Link href="/register" className="btn mt-6">
            Mulai pendaftaran
          </Link>
        </div>
      </div>
    );
  }

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("done");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <div className="shell py-8 lg:py-12">
      <StepRail current={3} />

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-10">
        <div>
          <p className="kicker">Langkah 3 dari 3</p>
          <h1 className="display mt-3 max-w-[18ch] text-[clamp(2.4rem,6vw,4rem)] leading-[0.92]">
            Tiket tercatat di tab ini
          </h1>
          <p className="mt-4 max-w-[52ch] text-[var(--color-ink-2)]">
            Satu tiket {tier.name} atas nama {order.name}. Simpan kode pesanan di bawah dan
            tunjukkan bersama KTP asli di gerbang pada Sabtu, 22 Mei 2027.
          </p>

          <div className="panel mt-8 rounded-3xl p-5 sm:p-6">
            <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-[var(--color-ink-2)] uppercase">
              Kode pesanan
            </p>
            <p className="display tabular mt-2 text-[2.2rem] leading-none text-[var(--color-accent)]">
              {order.code}
            </p>

            <div className="mt-5 flex flex-wrap gap-3 no-print">
              <button type="button" className="btn btn--ghost" onClick={() => copyCode(order.code)}>
                Salin kode
              </button>
              <button type="button" className="btn btn--ghost" onClick={() => window.print()}>
                Cetak bukti
              </button>
            </div>
            <p aria-live="polite" className="mt-3 text-xs text-[var(--color-ink-3)]">
              {copyState === "done" ? "Kode tersalin ke papan klip." : null}
              {copyState === "failed"
                ? "Browser menolak akses papan klip. Pilih kodenya manual, lalu salin."
                : null}
            </p>
          </div>

          <div className="mt-8 panel rounded-3xl p-5 sm:p-6">
            <h2 className="text-[0.72rem] font-semibold tracking-[0.14em] text-[var(--color-ink-3)] uppercase">
              Yang perlu dibawa
            </h2>
            <ul className="mt-3 space-y-2 text-[0.95rem] text-[var(--color-ink-2)]">
              <li>KTP asli dengan nama yang sama seperti di tiket.</li>
              <li>Kode pesanan di atas, tangkapan layar juga boleh.</li>
              <li>Botol minum kosong. Botol kaca tidak diizinkan masuk.</li>
            </ul>
            <p className="mt-4 text-sm text-[var(--color-ink-3)]">
              Jadwal shuttle dan gerbang ada di{" "}
              <Link className="link" href="/#jadwal">
                bagian jadwal
              </Link>
              .
            </p>
          </div>

          <p className="mt-8 max-w-[54ch] text-xs text-[var(--color-ink-3)]">
            Ini demo, jadi tidak ada email konfirmasi yang dikirim dan tidak ada tiket sungguhan
            yang diterbitkan. Data pesanan hanya tersimpan di tab browser ini.
          </p>
        </div>

        <aside className="lg:sticky lg:top-24">
          <TicketStub
            heading="Sore Bersama"
            subheading="Bukti pendaftaran"
            rows={[
              { label: "Nama", value: order.name, strong: true },
              { label: "Kategori", value: tier.name, strong: true },
              { label: "NIK", value: order.nikMasked },
              { label: "Gerbang", value: "15.00 WIB" },
              { label: "Total", value: formatIDR(order.total) },
              { label: "Metode", value: order.method },
            ]}
            serial={order.code.replace("SB-", "")}
            note="Tiket contoh untuk demo. Nomor seri tidak berlaku di gerbang."
          />

          <div className="mt-6 flex flex-col gap-3 no-print">
            <Link href="/" className="btn btn--ghost">
              Kembali ke halaman acara
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
