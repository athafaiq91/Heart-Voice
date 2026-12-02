import React from "react";

interface RiskGaugeProps {
  probability: number; // Rentang 0.0 sampai 1.0
}

const CX = 120;
const CY = 120;
const R = 90;
const STROKE = 18;

// Zona selaras dengan ambang klasifikasi model: >= 50% terindikasi potensi penyakit jantung.
const ZONES = [
  {
    from: 0,
    to: 30,
    stroke: "#22c55e",
    text: "text-green-700 dark:text-green-400",
    label: "Risiko Rendah",
  },
  {
    from: 30,
    to: 50,
    stroke: "#eab308",
    text: "text-yellow-700 dark:text-yellow-400",
    label: "Risiko Sedang",
  },
  {
    from: 50,
    to: 100,
    stroke: "#ef4444",
    text: "text-red-700 dark:text-red-400",
    label: "Risiko Tinggi",
  },
];

// Pemetaan polar setengah lingkaran: 0% di kiri (180 deg) dan 100% di kanan (0 deg).
const pointAt = (pct: number, radius: number) => {
  const theta = ((180 - pct * 1.8) * Math.PI) / 180;
  return {
    x: CX + radius * Math.cos(theta),
    y: CY - radius * Math.sin(theta),
  };
};

// Membangun perintah SVG arc (M start A rx ry rot large-arc sweep end) searah jarum jam di busur atas.
const arcPath = (fromPct: number, toPct: number) => {
  const start = pointAt(fromPct, R);
  const end = pointAt(toPct, R);
  const largeArc = toPct - fromPct > 50 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${R} ${R} 0 ${largeArc} 1 ${end.x} ${end.y}`;
};

const RiskGauge: React.FC<RiskGaugeProps> = ({ probability }) => {
  const pct = Math.min(100, Math.max(0, probability * 100));
  const zone = ZONES.find((z) => pct < z.to) ?? ZONES[ZONES.length - 1];
  const needleTip = pointAt(pct, R - 22);

  return (
    <div className="bg-surface-alt border border-line/60 rounded-xl p-5 sm:p-6">
      <h3 className="text-sm font-semibold text-ink text-center mb-4">
        Meteran Probabilitas Risiko Jantung
      </h3>

      <div className="flex flex-col items-center">
        <svg
          viewBox="0 0 240 150"
          className="w-full max-w-sm"
          role="img"
          aria-label={`Meteran risiko: ${pct.toFixed(1)} persen, ${zone.label}`}
        >
          {ZONES.map((z) => (
            <path
              key={z.label}
              d={arcPath(z.from, z.to)}
              fill="none"
              stroke={z.stroke}
              strokeWidth={STROKE}
              opacity={0.3}
            />
          ))}

          {pct > 0.5 && (
            <path
              d={arcPath(0, pct)}
              fill="none"
              stroke={zone.stroke}
              strokeWidth={STROKE}
              strokeLinecap="butt"
            />
          )}

          <line
            x1={CX}
            y1={CY}
            x2={needleTip.x}
            y2={needleTip.y}
            stroke="currentColor"
            className="text-ink"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <circle cx={CX} cy={CY} r={7} className="fill-ink" />
          <circle cx={CX} cy={CY} r={3} fill={zone.stroke} />

          <text
            x={CX - R}
            y={CY + 18}
            textAnchor="middle"
            fontSize="11"
            className="fill-ink-muted"
          >
            0%
          </text>
          <text
            x={CX}
            y={CY - R - 14}
            textAnchor="middle"
            fontSize="11"
            className="fill-ink-muted"
          >
            50%
          </text>
          <text
            x={CX + R}
            y={CY + 18}
            textAnchor="middle"
            fontSize="11"
            className="fill-ink-muted"
          >
            100%
          </text>
        </svg>

        <div className="text-center -mt-2">
          <div className={`text-4xl sm:text-5xl font-bold tabular-nums ${zone.text}`}>
            {pct.toFixed(1)}%
          </div>
          <div className={`text-sm font-semibold mt-1 ${zone.text}`}>
            {zone.label}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 w-full max-w-sm text-center">
          {ZONES.map((z) => (
            <div key={z.label} className="flex flex-col items-center gap-1">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: z.stroke }}
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-ink">{z.label}</span>
              <span className="text-xs text-ink-muted tabular-nums">
                {z.from}-{z.to}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RiskGauge;
