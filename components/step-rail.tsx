const STEPS = ["Tiket dan data", "Pembayaran", "Selesai"] as const;

export function StepRail({ current }: { current: 1 | 2 | 3 }) {
  return (
    <nav aria-label="Tahapan pendaftaran">
      <ol className="flex flex-wrap gap-x-6 gap-y-2 rounded-2xl border border-[var(--color-line-soft)] bg-[color-mix(in_oklab,var(--color-bg-elev)_70%,transparent)] p-3 text-sm sm:px-4">
        {STEPS.map((step, index) => {
          const number = index + 1;
          const isCurrent = number === current;
          const done = number < current;
          return (
            <li
              key={step}
              aria-current={isCurrent ? "step" : undefined}
              className={
                isCurrent
                  ? "flex items-center gap-2 font-semibold text-[var(--color-ink)]"
                  : done
                    ? "flex items-center gap-2 text-[var(--color-ink-2)]"
                    : "flex items-center gap-2 text-[var(--color-ink-3)]"
              }
            >
              <span
                className={`tabular inline-flex h-6 w-6 items-center justify-center rounded-full border text-[0.72rem] ${
                  isCurrent
                    ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                    : done
                      ? "border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink)]"
                      : "border-[var(--color-line-soft)] bg-transparent text-[var(--color-ink-3)]"
                }`}
              >
                {number}
              </span>
              {step}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
