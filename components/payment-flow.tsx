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
        <p className="mt-10 text-ink-2">Memuat data pendaftaran dari tab ini...</p>
      </div>
    );
  }

  if (draft === null || !tier) {
    return (
      <div className="shell py-12">
        <StepRail current={2} />
        <div className="mt-10 max-w-[52ch]">
          <h1 className="display text-[clamp(2.2rem,5.5vw,3.4rem)] leading-[0.9]">
            Belum ada tiket
            <br />
            yang dipilih
          </h1>
          <p className="mt-4 text-ink-2">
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

      <div className="mt-8 max-w-[46ch]">
        <h1 className="display text-[clamp(2.4rem,6vw,3.8rem)] leading-[0.9]">Pembayaran</h1>
        <p className="mt-4 text-ink-2">
          Periksa kategori dan totalnya, lalu pilih metode. Ini halaman simulasi: tidak ada uang
          yang berpindah dan tidak ada data kartu yang diminta.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-14">
        <div>
          <fieldset id="metode" tabIndex={-1}>
            <legend className="display text-[1.6rem] leading-none">Metode pembayaran</legend>
            <div className="mt-4 border-t border-ink/25">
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
                  <span className="min-w-0">
                    <span className="tier-name block text-[1.0625rem] font-semibold leading-snug">
                      {item.name}
                    </span>
                    <span className="mt-1.5 block text-[0.875rem] leading-snug text-ink-2">
                      {item.note}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {error ? (
            <p className="error-text mt-4">
              <span aria-hidden="true">!</span>
              {error}
            </p>
          ) : null}

          <div className="mt-8 border-t border-ink/20 pt-5">
            <h2 className="text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
              Pemesan
            </h2>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-ink-2">Nama</dt>
                <dd className="font-medium">{draft.registration.fullName}</dd>
              </div>
              <div>
                <dt className="text-ink-2">NIK</dt>
                <dd className="tabular font-medium">{maskNik(draft.registration.nik)}</dd>
              </div>
              <div>
                <dt className="text-ink-2">Email</dt>
                <dd className="font-medium break-all">{draft.registration.email}</dd>
              </div>
              <div>
                <dt className="text-ink-2">WhatsApp</dt>
                <dd className="tabular font-medium">{draft.registration.phone}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-ink-3">
              Salah isi?{" "}
              <Link className="link" href="/register">
                Ulangi pendaftaran
              </Link>
              . Data yang tersimpan di tab ini akan diganti.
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
              { label: "Tanggal", value: "22.05.27" },
            ]}
            note="Harga sudah termasuk pajak. Tiket tidak dapat dikembalikan."
          />

          <button
            type="button"
            onClick={handlePay}
            className="btn mt-5 w-full"
            disabled={paying}
          >
            {paying ? "Memproses..." : `Bayar ${formatIDR(total)}`}
          </button>

          <p className="hint mt-3" aria-live="polite">
            {paying
              ? "Pembayaran sedang diproses. Jangan tutup halaman ini."
              : "Tombol ini hanya mensimulasikan pembayaran berhasil."}
          </p>
        </aside>
      </div>
    </div>
  );
}
