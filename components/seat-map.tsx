import type { TierId } from "@/lib/rules";

type Zone = { id: TierId; label: string; x: number; y: number; w: number; h: number };

const ZONES: Zone[] = [
  { id: "vip", label: "VIP", x: 4, y: 40, w: 52, h: 70 },
  { id: "vip", label: "VIP", x: 304, y: 40, w: 52, h: 70 },
  { id: "festival", label: "FESTIVAL", x: 64, y: 40, w: 232, h: 70 },
  { id: "cat1", label: "CAT 1", x: 48, y: 118, w: 264, h: 30 },
  { id: "cat2", label: "CAT 2", x: 40, y: 154, w: 280, h: 30 },
  { id: "cat3", label: "CAT 3", x: 32, y: 190, w: 296, h: 30 },
  { id: "cat4", label: "CAT 4", x: 24, y: 226, w: 312, h: 30 },
  { id: "cat5", label: "CAT 5", x: 16, y: 262, w: 328, h: 30 },
];

const IDLE_STROKE = "color-mix(in oklab, var(--color-line) 90%, transparent)";

export function SeatMap({ selected }: { selected: TierId | null }) {
  return (
    <figure className="panel rounded-3xl p-4 sm:p-5">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <p className="kicker">Denah area</p>
          <p className="mt-1 text-sm text-[var(--color-ink-3)]">Tampak atas, tidak berskala</p>
        </div>
      </div>
      <svg viewBox="0 0 360 300" aria-hidden="true" className="w-full max-w-[460px]">
        <defs>
          <linearGradient id="stage" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--color-accent)" />
            <stop offset="100%" stopColor="var(--color-accent-deep)" />
          </linearGradient>
        </defs>
        <rect x={64} y={4} width={232} height={28} rx={14} fill="url(#stage)" />
        <text
          x={180}
          y={22}
          textAnchor="middle"
          fill="var(--color-accent-ink)"
          fontSize={11}
          fontWeight={700}
          letterSpacing="0.16em"
        >
          PANGGUNG
        </text>

        {ZONES.map((zone, index) => {
          const active = selected === zone.id;
          return (
            <g key={`${zone.id}-${index}`}>
              <rect
                x={zone.x}
                y={zone.y}
                width={zone.w}
                height={zone.h}
                rx={zone.h > 40 ? 14 : 10}
                fill={active ? "color-mix(in oklab, var(--color-accent) 28%, transparent)" : "color-mix(in oklab, var(--color-surface) 55%, transparent)"}
                stroke={active ? "var(--color-accent)" : IDLE_STROKE}
                strokeWidth={active ? 1.5 : 1}
              />
              <text
                x={zone.x + zone.w / 2}
                y={zone.y + zone.h / 2 + 4}
                textAnchor="middle"
                fill={active ? "var(--color-accent)" : "var(--color-ink-2)"}
                fontSize={zone.h > 40 ? 12 : 11}
                fontWeight={active ? 700 : 600}
                letterSpacing="0.08em"
              >
                {zone.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-xs text-[var(--color-ink-3)]">
        Zona yang dipilih menyala. Area festival adalah area berdiri tanpa kursi.
      </figcaption>
    </figure>
  );
}
