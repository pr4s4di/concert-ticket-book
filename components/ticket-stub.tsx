import type { ReactNode } from "react";

const BARS = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 1, 3, 1, 2, 1, 4, 1, 1, 2, 3, 1, 2];

export type StubRow = { label: string; value: ReactNode; strong?: boolean };

type TicketStubProps = {
  heading: string;
  subheading?: string;
  rows: StubRow[];
  serial?: string;
  note?: string;
  className?: string;
};

export function TicketStub({ heading, subheading, rows, serial, note, className }: TicketStubProps) {
  return (
    <div className={`stub ${className ?? ""}`}>
      <div className="flex items-start justify-between gap-4 p-5 pl-6">
        <div>
          <p className="display text-[1.55rem] leading-none">{heading}</p>
          {subheading ? (
            <p className="mt-1.5 text-[0.7rem] font-semibold tracking-[0.14em] text-[var(--color-ink-2)] uppercase">
              {subheading}
            </p>
          ) : null}
        </div>
        <p className="display text-[1.05rem] leading-none text-[var(--color-accent)]">2027</p>
      </div>

      <div className="punch" />

      <dl className="grid grid-cols-2 gap-x-4 gap-y-4 p-5 pl-6">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-[0.66rem] font-semibold tracking-[0.13em] text-[var(--color-ink-2)] uppercase">
              {row.label}
            </dt>
            <dd
              className={`tabular mt-1 text-[0.95rem] leading-tight ${
                row.strong ? "font-semibold text-[var(--color-ink)]" : "text-[var(--color-ink-2)]"
              }`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex items-end justify-between gap-4 border-t border-[var(--color-line-soft)] px-5 py-4 pl-6">
        <div aria-hidden="true" className="flex h-9 items-stretch gap-[2px] opacity-70">
          {BARS.map((weight, index) => (
            <span key={index} className="block bg-[var(--color-ink-2)]" style={{ width: `${weight}px` }} />
          ))}
        </div>
        {serial ? (
          <p className="tabular text-[0.7rem] tracking-[0.08em] text-[var(--color-ink-2)]">No. {serial}</p>
        ) : null}
      </div>

      {note ? (
        <p className="border-t border-[var(--color-line-soft)] px-5 py-3 pl-6 text-xs text-[var(--color-ink-3)]">
          {note}
        </p>
      ) : null}
    </div>
  );
}
