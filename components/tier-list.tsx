import { formatIDR } from "@/lib/format";
import { SERVICE_FEE, TIERS, type TierId } from "@/lib/rules";

export function TierList({
  value,
  onChange,
}: {
  value: TierId | null;
  onChange: (id: TierId) => void;
}) {
  return (
    <fieldset id="tier" className="panel rounded-3xl p-5 sm:p-6">
      <legend className="display px-1 text-[1.7rem] leading-none">Kategori tiket</legend>
      <p className="mt-2 text-sm text-[var(--color-ink-2)]">
        Harga per tiket. Biaya layanan {formatIDR(SERVICE_FEE)} ditambahkan di halaman pembayaran.
      </p>

      <div className="mt-5 space-y-2">
        {TIERS.map((tier) => (
          <label key={tier.id} className="tier-row" data-selected={value === tier.id}>
            <input
              type="radio"
              name="tier"
              value={tier.id}
              checked={value === tier.id}
              onChange={() => onChange(tier.id)}
              className="sr-only"
            />
            <span className="tier-mark" aria-hidden="true">
              <svg viewBox="0 0 12 12">
                <circle cx="6" cy="6" r="3.4" fill="currentColor" />
              </svg>
            </span>
            <span className="min-w-0">
              <span className="tier-name display block text-[1.35rem] leading-none transition-colors">
                {tier.name}
              </span>
              <span className="mt-1 block text-[0.68rem] font-semibold tracking-[0.14em] text-[var(--color-ink-3)] uppercase">
                {tier.kind}
              </span>
            </span>
            <span className="tabular text-right text-[0.98rem] font-semibold text-[var(--color-ink)]">
              {formatIDR(tier.price)}
            </span>
            <span className="col-span-2 text-[0.9rem] leading-snug text-[var(--color-ink-2)] sm:col-start-2 sm:col-span-2">
              {tier.view}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
