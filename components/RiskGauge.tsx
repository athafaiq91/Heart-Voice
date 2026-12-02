import React from "react";
import { buildProbabilitySummary, QuizValues } from "../src/quizUtils.ts";

interface RiskGaugeProps {
  probability: number; // Rentang 0.0 sampai 1.0
  values?: QuizValues;
}

// Zona disusun dari kiri (hijau / risiko rendah) ke kanan (merah / risiko tinggi).
const BAR_SEGMENTS = [
  {
    from: 0,
    to: 30,
    widthPct: 30,
    barClass: "bg-green-600 dark:bg-green-500",
    dotColor: "#16a34a",
    text: "text-green-700 dark:text-green-400",
    label: "Risiko Rendah",
    rangeText: "0-30%",
  },
  {
    from: 30,
    to: 50,
    widthPct: 20,
    barClass: "bg-yellow-500 dark:bg-yellow-400",
    dotColor: "#eab308",
    text: "text-yellow-700 dark:text-yellow-400",
    label: "Risiko Sedang",
    rangeText: "30-50%",
  },
  {
    from: 50,
    to: 100,
    widthPct: 50,
    barClass: "bg-red-600 dark:bg-red-500",
    dotColor: "#dc2626",
    text: "text-red-700 dark:text-red-400",
    label: "Risiko Tinggi",
    rangeText: "50-100%",
  },
];

const RiskGauge: React.FC<RiskGaugeProps> = ({ probability, values }) => {
  const pct = Math.min(100, Math.max(0, probability * 100));
  const zone =
    pct < 30
      ? BAR_SEGMENTS[0]
      : pct < 50
      ? BAR_SEGMENTS[1]
      : BAR_SEGMENTS[2];

  // Karena 0% berada di kiri dan 100% di kanan, posisi penanda sama dengan pct.
  const markerLeftPct = pct;
  const summary = values ? buildProbabilitySummary(probability, values) : null;

  return (
    <div className="bg-surface-alt border border-line/60 rounded-xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-ink">
          Indikator Probabilitas Risiko Jantung
        </h3>
        <div className="flex items-baseline gap-2">
          <span className={`text-3xl sm:text-4xl font-bold tabular-nums ${zone.text}`}>
            {pct.toFixed(1)}%
          </span>
          <span className={`text-sm font-semibold ${zone.text}`}>
            ({zone.label})
          </span>
        </div>
      </div>

      <div
        role="img"
        aria-label={`Bar indikator risiko: ${pct.toFixed(1)} persen, ${zone.label}`}
        className="space-y-2"
      >
        <div className="flex justify-between text-xs font-medium text-ink-muted tabular-nums">
          <span>0% (Risiko Rendah)</span>
          <span>50%</span>
          <span>100% (Risiko Tinggi)</span>
        </div>

        <div className="relative py-2">
          <div className="h-5 w-full rounded-lg overflow-hidden flex border border-line/60">
            {BAR_SEGMENTS.map((seg) => (
              <div
                key={seg.label}
                style={{ width: `${seg.widthPct}%` }}
                className={`${seg.barClass} h-full`}
              />
            ))}
          </div>

          {/* Garis penanda posisi skor pasien saat ini pada bar indikator. */}
          <div
            style={{ left: `${markerLeftPct}%` }}
            className="absolute top-0 bottom-0 -translate-x-1/2 flex flex-col items-center pointer-events-none"
          >
            <span className="w-3 h-3 rounded-full bg-ink border-2 border-surface" />
            <span className="w-0.5 flex-1 bg-ink" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center pt-1">
        {BAR_SEGMENTS.map((seg) => (
          <div key={seg.label} className="flex flex-col items-center gap-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: seg.dotColor }}
                aria-hidden="true"
              />
              {seg.label}
            </span>
            <span className="text-xs text-ink-muted tabular-nums">
              {seg.rangeText}
            </span>
          </div>
        ))}
      </div>

      {summary && (
        <div className="border-t border-line/40 pt-4 space-y-2.5 text-xs sm:text-sm">
          <h4 className="font-semibold text-ink">
            Mengapa probabilitasnya {pct.toFixed(1)}%?
          </h4>
          <p className="text-ink-muted leading-relaxed">{summary.headline}</p>

          {summary.elevatedItems.length > 0 && (
            <p className="text-xs text-ink leading-relaxed">
              <span className="font-semibold text-red-700 dark:text-red-300">
                Pendorong naik utama:
              </span>{" "}
              {summary.elevatedItems.join(", ")}.
            </p>
          )}

          {summary.watchItems.length > 0 && (
            <p className="text-xs text-ink leading-relaxed">
              <span className="font-semibold text-yellow-700 dark:text-yellow-300">
                Faktor batas atas / pantau:
              </span>{" "}
              {summary.watchItems.join(", ")}.
            </p>
          )}

          {summary.normalItems.length > 0 && (
            <p className="text-xs text-ink-muted leading-relaxed">
              <span className="font-semibold text-green-700 dark:text-green-400">
                Penahan (masih normal):
              </span>{" "}
              {summary.normalItems.join(", ")}.
            </p>
          )}

          <p className="text-xs text-ink-muted">
            Catatan model: nilai persentase berasal dari jarak kombinasi 13
            input terhadap batas keputusan model SVC kernel RBF (fungsi sigmoid).
          </p>
        </div>
      )}
    </div>
  );
};

export default RiskGauge;
