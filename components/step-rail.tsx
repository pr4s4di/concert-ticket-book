const STEPS = ["Tiket dan data", "Pembayaran", "Selesai"] as const;

export function StepRail({ current }: { current: 1 | 2 | 3 }) {
  return (
    <nav aria-label="Tahapan pendaftaran">
      <ol className="flex flex-wrap gap-x-7 gap-y-2 border-b border-ink/20 pb-3 text-sm">
        {STEPS.map((step, index) => {
          const number = index + 1;
          const isCurrent = number === current;
          return (
            <li
              key={step}
              aria-current={isCurrent ? "step" : undefined}
              className={isCurrent ? "font-semibold text-ink" : "text-ink-3"}
            >
              <span className="tabular mr-2">0{number}</span>
              {step}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
