import type { TierId } from "@/lib/rules";

type Zone = { id: TierId; label: string; x: number; y: number; w: number; h: number };

const ZONES: Zone[] = [
  { id: "vip", label: "VIP", x: 4, y: 40, w: 52, h: 70 },
  { id: "vip", label: "VIP", x: 304, y: 40, w: 52, h: 70 },
  { id: "festival", label: "FESTIVAL · BERDIRI", x: 64, y: 40, w: 232, h: 70 },
  { id: "cat1", label: "CAT 1", x: 48, y: 118, w: 264, h: 30 },
  { id: "cat2", label: "CAT 2", x: 40, y: 154, w: 280, h: 30 },
  { id: "cat3", label: "CAT 3", x: 32, y: 190, w: 296, h: 30 },
  { id: "cat4", label: "CAT 4", x: 24, y: 226, w: 312, h: 30 },
  { id: "cat5", label: "CAT 5", x: 16, y: 262, w: 328, h: 30 },
];

const IDLE_STROKE = "color-mix(in oklab, var(--color-ink) 45%, transparent)";

export function SeatMap({ selected }: { selected: TierId | null }) {
  return (
    <figure>
      <svg viewBox="0 0 360 300" aria-hidden="true" className="w-full max-w-[460px]">
        <rect x={64} y={4} width={232} height={28} fill="var(--color-ink)" />
        <text
          x={180}
          y={22}
          textAnchor="middle"
          fill="var(--color-paper)"
          fontSize={11}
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
                fill={active ? "var(--color-red)" : "transparent"}
                stroke={active ? "var(--color-red-deep)" : IDLE_STROKE}
                strokeWidth={1}
              />
              <text
                x={zone.x + zone.w / 2}
                y={zone.y + zone.h / 2 + 4}
                textAnchor="middle"
                fill={active ? "var(--color-paper)" : "var(--color-ink-2)"}
                fontSize={11}
                letterSpacing="0.08em"
              >
                {zone.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-xs text-ink-3">
        Peta tampak atas, tidak berskala. Zona yang dipilih ditandai merah.
      </figcaption>
    </figure>
  );
}
