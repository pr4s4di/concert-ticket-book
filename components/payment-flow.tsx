"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StepRail } from "@/components/step-rail";
import { TicketStub } from "@/components/ticket-stub";
import { clearDraft, makeOrderCode, readDraft, saveOrder } from "@/lib/booking";
import { formatIDR } from "@/lib/format";
import { SERVICE_FEE, findTier, maskNik, totalFor } from "@/lib/rules";
import { useSessionValue } from "@/lib/use-session";

const METHODS = [
  {
    id: "qris",
    name: "QRIS",
    note: "Pindai kode dengan aplikasi bank atau e-wallet apa pun.",
  },
  {
    id: "va",
    name: "Virtual account BCA",
    note: "Nomor virtual account muncul setelah kamu menekan tombol bayar.",
  },
  {
    id: "ewallet",
    name: "GoPay",
    note: "Bayar dari saldo GoPay atau lewat aplikasi Gojek.",
  },
] as const;

export function PaymentFlow() {
  const router = useRouter();
  const draft = useSessionValue(readDraft);
  const [method, setMethod] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);

  const tier = draft ? findTier(draft.tierId) : undefined;
  const total = tier ? totalFor(tier.price) : 0;

  function handlePay() {
    if (!draft || !tier) return;
    if (!method) {
      setError("Pilih metode pembayaran dulu.");
      document.getElementById("metode")?.focus();
      return;
    }
    if (paying) return;

    setError(null);
    setPaying(true);
    const chosen = METHODS.find((item) => item.id === method);

    window.setTimeout(() => {
      saveOrder({
        code: makeOrderCode(),
        tierId: draft.tierId,
        name: draft.registration.fullName.trim(),
        nikMasked: maskNik(draft.registration.nik),
        email: draft.registration.email.trim(),
        method: chosen ? chosen.name : method,
        total,
        createdAt: new Date().toISOString(),
      });
      clearDraft();
      router.push("/success");
    }, 1200);
  }

  if (draft === undefined) {
    return (
      <div className="shell py-12">
        <StepRail current={2} />
        <p className="mt-10 text-[var(--color-ink-2)]">Memuat data pendaftaran dari tab ini...</p>
      </div>
    );
  }

  if (draft === null || !tier) {
    return (
      <div className="shell py-12">
        <StepRail current={2} />
        <div className="panel mt-10 max-w-[56ch] rounded-3xl p-6 sm:p-8">
          <p className="kicker">Langkah 2</p>
          <h1 className="display mt-3 text-[clamp(2.2rem,5.5vw,3.4rem)] leading-[0.92]">
            Belum ada tiket yang dipilih
          </h1>
          <p className="mt-4 text-[var(--color-ink-2)]">
            Halaman pembayaran butuh data pemesan dari halaman pendaftaran. Pilih kategori tiket
            di sana, lalu kembali ke sini.
          </p>
          <Link href="/register" className="btn mt-6">
            Kembali ke pendaftaran
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="shell py-8 lg:py-12">
      <StepRail current={2} />

      <div className="mt-8 max-w-[52ch]">
        <p className="kicker">Langkah 2 dari 3</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,4rem)] leading-[0.92]">Pembayaran</h1>
        <p className="mt-4 text-[var(--color-ink-2)]">
          Periksa kategori dan totalnya, lalu pilih metode. Ini simulasi pembayaran: tidak ada
          uang yang berpindah dan tidak ada data kartu yang diminta.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-10">
        <div className="space-y-6">
          <fieldset id="metode" tabIndex={-1} className="panel rounded-3xl p-5 sm:p-6">
            <legend className="display px-1 text-[1.6rem] leading-none">Metode pembayaran</legend>
            <div className="mt-5 space-y-2">
              {METHODS.map((item) => (
                <label
                  key={item.id}
                  className="tier-row"
                  data-selected={method === item.id}
                >
                  <input
                    type="radio"
                    name="metode"
                    value={item.id}
                    checked={method === item.id}
                    onChange={() => {
                      setMethod(item.id);
                      setError(null);
                    }}
                    className="sr-only"
                  />
                  <span className="tier-mark" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <circle cx="6" cy="6" r="3.4" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="col-span-2 min-w-0">
                    <span className="tier-name block text-[1.05rem] font-semibold leading-snug text-[var(--color-ink)]">
                      {item.name}
                    </span>
                    <span className="mt-1 block text-[0.9rem] leading-snug text-[var(--color-ink-2)]">
                      {item.note}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            {error ? (
              <p className="error-text mt-4">
                <span aria-hidden="true">!</span>
                {error}
              </p>
            ) : null}
          </fieldset>

          <div className="panel rounded-3xl p-5 sm:p-6">
            <p className="kicker">Data pemesan</p>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[var(--color-ink-2)]">Nama</dt>
                <dd className="mt-0.5 font-semibold text-[var(--color-ink)]">{draft.registration.fullName}</dd>
              </div>
              <div>
                <dt className="text-[var(--color-ink-2)]">NIK</dt>
                <dd className="tabular mt-0.5 font-semibold text-[var(--color-ink)]">{maskNik(draft.registration.nik)}</dd>
              </div>
              <div>
                <dt className="text-[var(--color-ink-2)]">Email</dt>
                <dd className="mt-0.5 break-all font-medium text-[var(--color-ink-2)]">{draft.registration.email}</dd>
              </div>
              <div>
                <dt className="text-[var(--color-ink-2)]">WhatsApp</dt>
                <dd className="tabular mt-0.5 font-medium text-[var(--color-ink-2)]">{draft.registration.phone}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-[var(--color-ink-3)]">
              Ada yang salah?{" "}
              <Link className="link" href="/register">
                Ulangi pendaftaran
              </Link>{" "}
              untuk mengganti data di tab ini.
            </p>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24">
          <TicketStub
            heading="Sore Bersama"
            subheading="Ringkasan pesanan"
            rows={[
              { label: "Kategori", value: tier.name, strong: true },
              { label: "Jumlah", value: "1 tiket" },
              { label: "Harga tiket", value: formatIDR(tier.price) },
              { label: "Biaya layanan", value: formatIDR(SERVICE_FEE) },
              { label: "Total", value: formatIDR(total), strong: true },
              { label: "Tanggal", value: "22 Mei 2027" },
            ]}
            note="Harga sudah termasuk pajak. Tiket contoh ini tidak dapat dikembalikan."
          />

          <button
            type="button"
            onClick={handlePay}
            className="btn mt-5 w-full"
            disabled={paying}
          >
            {paying ? "Memproses pembayaran..." : `Bayar ${formatIDR(total)}`}
          </button>

          <p className="mt-3 text-sm text-[var(--color-ink-2)]" aria-live="polite">
            {paying
              ? "Pembayaran sedang diproses. Jangan tutup halaman ini."
              : "Tombol ini hanya mensimulasikan pembayaran berhasil."}
          </p>
        </aside>
      </div>
    </div>
  );
}
