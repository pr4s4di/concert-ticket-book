"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SeatMap } from "@/components/seat-map";
import { StepRail } from "@/components/step-rail";
import { TierList } from "@/components/tier-list";
import { saveDraft } from "@/lib/booking";
import { formatIDR } from "@/lib/format";
import {
  SERVICE_FEE,
  emptyRegistration,
  findTier,
  firstErrorField,
  totalFor,
  validateRegistration,
  type Errors,
  type FieldKey,
  type Registration,
  type TierId,
} from "@/lib/rules";

type TierError = { tier?: string };

export function RegisterFlow() {
  const router = useRouter();
  const [tierId, setTierId] = useState<TierId | null>(null);
  const [form, setForm] = useState<Registration>(emptyRegistration);
  const [errors, setErrors] = useState<Errors & TierError>({});
  const [submitting, setSubmitting] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const tier = findTier(tierId);
  const messages = Object.entries(errors).filter(([, message]) => Boolean(message)) as Array<
    [string, string]
  >;

  function update<K extends FieldKey>(field: K, value: Registration[K]) {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) {
      const next = validateRegistration({ ...form, [field]: value });
      setErrors((previous) => ({ ...previous, [field]: next[field] }));
    }
  }

  function check(field: FieldKey) {
    const value = form[field];
    if (typeof value === "string" && value.trim() === "") return;
    const next = validateRegistration(form);
    setErrors((previous) => ({ ...previous, [field]: next[field] }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors & TierError = validateRegistration(form);
    if (!tierId) next.tier = "Pilih satu kategori tiket dulu.";

    if (Object.keys(next).length > 0) {
      setErrors(next);
      const first = firstErrorField(next);
      requestAnimationFrame(() => {
        if (!first && next.tier) {
          document.querySelector<HTMLInputElement>('input[name="tier"]')?.focus();
          return;
        }
        summaryRef.current?.focus();
      });
      return;
    }

    if (!tierId) return;
    setSubmitting(true);
    saveDraft({ tierId, registration: form });
    router.push("/payment");
  }

  return (
    <div className="shell py-8 lg:py-12">
      <StepRail current={1} />

      <div className="mt-8 max-w-[46ch]">
        <h1 className="display text-[clamp(2.4rem,6vw,3.8rem)] leading-[0.9]">
          Pilih tiket,
          <br />
          isi data pemesan
        </h1>
        <p className="mt-4 text-ink-2">
          Satu pendaftaran untuk satu tiket. Data yang kamu isi dipakai untuk verifikasi di
          gerbang, jadi samakan dengan KTP.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SeatMap selected={tierId} />
        </div>

        <TierList value={tierId} onChange={setTierId} />
      </div>

      <form
        id="registrasi"
        noValidate
        onSubmit={handleSubmit}
        className="mt-14 grid gap-10 border-t border-ink/20 pt-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-14"
      >
        <div>
          {messages.length > 0 ? (
            <div
              ref={summaryRef}
              tabIndex={-1}
              className="mb-8 border border-red-deep bg-red/5 p-4"
            >
              <p className="font-semibold text-red-deep">
                Ada {messages.length} bagian yang perlu diperbaiki.
              </p>
              <ul className="mt-2 space-y-1 text-sm">
                {messages.map(([field, message]) => (
                  <li key={field}>
                    <a className="link" href={`#${field}`}>
                      {message}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <fieldset>
            <legend className="display text-[1.6rem] leading-none">Data diri</legend>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="field sm:col-span-2">
                <label className="field-label" htmlFor="fullName">
                  Nama lengkap
                </label>
                <input
                  className="input"
                  id="fullName"
                  name="name"
                  autoComplete="name"
                  enterKeyHint="next"
                  value={form.fullName}
                  onChange={(event) => update("fullName", event.target.value)}
                  onBlur={() => check("fullName")}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? "fullName-error" : undefined}
                />
                {errors.fullName ? (
                  <p className="error-text" id="fullName-error">
                    <span aria-hidden="true">!</span>
                    {errors.fullName}
                  </p>
                ) : null}
              </div>

              <div className="field sm:col-span-2">
                <label className="field-label" htmlFor="nik">
                  NIK
                </label>
                <span className="hint" id="nik-hint">
                  16 angka sesuai KTP, tanpa spasi atau tanda hubung.
                </span>
                <input
                  className="input tabular"
                  id="nik"
                  name="nik"
                  inputMode="numeric"
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={20}
                  enterKeyHint="next"
                  value={form.nik}
                  onChange={(event) => update("nik", event.target.value)}
                  onBlur={() => check("nik")}
                  aria-invalid={Boolean(errors.nik)}
                  aria-describedby={errors.nik ? "nik-hint nik-error" : "nik-hint"}
                />
                {errors.nik ? (
                  <p className="error-text" id="nik-error">
                    <span aria-hidden="true">!</span>
                    {errors.nik}
                  </p>
                ) : null}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="birthPlace">
                  Tempat lahir
                </label>
                <input
                  className="input"
                  id="birthPlace"
                  name="birthPlace"
                  autoComplete="off"
                  enterKeyHint="next"
                  value={form.birthPlace}
                  onChange={(event) => update("birthPlace", event.target.value)}
                  onBlur={() => check("birthPlace")}
                  aria-invalid={Boolean(errors.birthPlace)}
                  aria-describedby={errors.birthPlace ? "birthPlace-error" : undefined}
                />
                {errors.birthPlace ? (
                  <p className="error-text" id="birthPlace-error">
                    <span aria-hidden="true">!</span>
                    {errors.birthPlace}
                  </p>
                ) : null}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="birthDate">
                  Tanggal lahir
                </label>
                <input
                  className="input tabular"
                  id="birthDate"
                  name="birthDate"
                  type="date"
                  autoComplete="bday"
                  value={form.birthDate}
                  onChange={(event) => update("birthDate", event.target.value)}
                  onBlur={() => check("birthDate")}
                  aria-invalid={Boolean(errors.birthDate)}
                  aria-describedby={errors.birthDate ? "birthDate-error" : undefined}
                />
                {errors.birthDate ? (
                  <p className="error-text" id="birthDate-error">
                    <span aria-hidden="true">!</span>
                    {errors.birthDate}
                  </p>
                ) : null}
              </div>
            </div>
          </fieldset>

          <fieldset className="mt-10">
            <legend className="display text-[1.6rem] leading-none">Kontak</legend>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="field">
                <label className="field-label" htmlFor="phone">
                  Nomor WhatsApp
                </label>
                <input
                  className="input tabular"
                  id="phone"
                  name="tel"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  enterKeyHint="next"
                  value={form.phone}
                  onChange={(event) => update("phone", event.target.value)}
                  onBlur={() => check("phone")}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                />
                {errors.phone ? (
                  <p className="error-text" id="phone-error">
                    <span aria-hidden="true">!</span>
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="email">
                  Email
                </label>
                <input
                  className="input"
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  autoCapitalize="none"
                  enterKeyHint="next"
                  value={form.email}
                  onChange={(event) => update("email", event.target.value)}
                  onBlur={() => check("email")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email ? (
                  <p className="error-text" id="email-error">
                    <span aria-hidden="true">!</span>
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="field sm:col-span-2">
                <label className="field-label" htmlFor="address">
                  Alamat domisili
                </label>
                <textarea
                  className="input"
                  id="address"
                  name="street-address"
                  autoComplete="street-address"
                  rows={3}
                  enterKeyHint="done"
                  value={form.address}
                  onChange={(event) => update("address", event.target.value)}
                  onBlur={() => check("address")}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? "address-error" : undefined}
                />
                {errors.address ? (
                  <p className="error-text" id="address-error">
                    <span aria-hidden="true">!</span>
                    {errors.address}
                  </p>
                ) : null}
              </div>
            </div>
          </fieldset>

          <div className="mt-8 border-t border-ink/20 pt-6">
            <div className="checkbox-row">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                checked={form.terms}
                onChange={(event) => {
                  const checked = event.target.checked;
                  setForm((previous) => ({ ...previous, terms: checked }));
                  const next = validateRegistration({ ...form, terms: checked });
                  setErrors((previous) => ({ ...previous, terms: next.terms }));
                }}
                aria-invalid={Boolean(errors.terms)}
                aria-describedby={errors.terms ? "terms-error" : undefined}
              />
              <label htmlFor="terms" className="text-[0.9375rem]">
                Saya sudah membaca dan setuju dengan{" "}
                <Link className="link" href="/terms">
                  ketentuan acara
                </Link>
                , termasuk aturan barang bawaan dan kebijakan pengembalian tiket.
              </label>
            </div>
            {errors.terms ? (
              <p className="error-text mt-1" id="terms-error">
                <span aria-hidden="true">!</span>
                {errors.terms}
              </p>
            ) : null}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24">
          <div className="border border-ink/25 bg-paper-2 p-5">
            <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
              Ringkasan
            </p>
            <p className="display mt-2 text-[1.6rem] leading-none">Sore Bersama</p>

            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-2">Kategori</dt>
                <dd className="font-medium">{tier ? tier.name : "Belum dipilih"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-2">Harga tiket</dt>
                <dd className="tabular">{tier ? formatIDR(tier.price) : "-"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-2">Biaya layanan</dt>
                <dd className="tabular">{tier ? formatIDR(SERVICE_FEE) : "-"}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-ink/20 pt-2 font-semibold">
                <dt>Total</dt>
                <dd className="tabular">{tier ? formatIDR(totalFor(tier.price)) : "-"}</dd>
              </div>
            </dl>

            <button type="submit" className="btn mt-5 w-full" disabled={submitting}>
              {submitting ? "Menyimpan..." : "Lanjut ke pembayaran"}
            </button>
            <p className="hint mt-3">
              Data disimpan di tab ini sampai pembayaran selesai, tidak dikirim ke mana pun.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
