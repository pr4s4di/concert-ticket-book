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
    <fieldset id="tier">
      <legend className="display text-[1.6rem] leading-none">Kategori tiket</legend>
      <p className="hint mt-1">
        Harga per tiket. Biaya layanan {formatIDR(SERVICE_FEE)} ditambahkan di halaman pembayaran.
      </p>

      <div className="mt-4 border-t border-ink/25">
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
              <span className="tier-name display block text-[1.3rem] leading-none transition-colors">
                {tier.name}
              </span>
            </span>
            <span className="tabular text-right text-[0.9375rem] font-medium">
              {formatIDR(tier.price)}
            </span>
            <span className="col-span-2 text-[0.875rem] leading-snug text-ink-2">{tier.view}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
