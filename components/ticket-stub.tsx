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
      <div className="flex items-start justify-between gap-4 p-5">
        <div>
          <p className="display text-[1.5rem] leading-none">{heading}</p>
          {subheading ? (
            <p className="mt-1.5 text-[0.7rem] font-semibold tracking-[0.12em] text-ink-2 uppercase">
              {subheading}
            </p>
          ) : null}
        </div>
        <p className="display text-[1.1rem] leading-none text-red">2027</p>
      </div>

      <div className="punch" />

      <dl className="grid grid-cols-2 gap-x-4 gap-y-4 p-5">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-[0.65rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
              {row.label}
            </dt>
            <dd
              className={`tabular mt-1 text-[0.9375rem] leading-tight ${
                row.strong ? "font-semibold" : ""
              }`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex items-end justify-between gap-4 border-t border-ink/20 px-5 py-4">
        <div aria-hidden="true" className="flex h-9 items-stretch gap-[2px]">
          {BARS.map((weight, index) => (
            <span key={index} className="block bg-ink" style={{ width: `${weight}px` }} />
          ))}
        </div>
        {serial ? (
          <p className="tabular text-[0.7rem] tracking-[0.08em] text-ink-2">No. {serial}</p>
        ) : null}
      </div>

      {note ? <p className="border-t border-ink/20 px-5 py-3 text-xs text-ink-2">{note}</p> : null}
    </div>
  );
}
