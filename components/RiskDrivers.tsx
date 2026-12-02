import React from "react";
import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import {
  analyzeRiskDrivers,
  DriverStatus,
  QuizValues,
} from "../src/quizUtils.ts";

interface RiskDriversProps {
  values: QuizValues;
}

const STATUS_STYLE: Record<
  DriverStatus,
  { badge: string; label: string; border: string; icon: React.ReactNode }
> = {
  elevated: {
    badge: "bg-red-700 text-white",
    label: "Perlu perhatian tinggi",
    border: "border-red-700/50 dark:border-red-400/50",
    icon: (
      <AlertTriangle
        className="w-4 h-4 text-red-700 dark:text-red-300 shrink-0"
        aria-hidden="true"
      />
    ),
  },
  watch: {
    badge: "bg-yellow-700 text-white",
    label: "Batas atas / pantau",
    border: "border-yellow-700/50 dark:border-yellow-400/50",
    icon: (
      <Info
        className="w-4 h-4 text-yellow-800 dark:text-yellow-300 shrink-0"
        aria-hidden="true"
      />
    ),
  },
  normal: {
    badge: "bg-green-700 text-white",
    label: "Dalam batas normal",
    border: "border-line/50",
    icon: (
      <CheckCircle2
        className="w-4 h-4 text-green-700 dark:text-green-400 shrink-0"
        aria-hidden="true"
      />
    ),
  },
};

const RiskDrivers: React.FC<RiskDriversProps> = ({ values }) => {
  const drivers = analyzeRiskDrivers(values);
  const flaggedCount = drivers.filter((d) => d.status !== "normal").length;

  return (
    <div className="bg-surface-alt border border-line/60 rounded-xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-ink">
            Faktor Pendorong Risiko dari Data Anda
          </h3>
          <p className="text-sm text-ink-muted">
            Ringkasan faktor klinis yang berada di atas batas ideal (
            <strong className="text-ink tabular-nums">{flaggedCount}</strong>{" "}
            parameter perlu diperhatikan) dan yang masih normal.
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {drivers.map((item) => {
          const s = STATUS_STYLE[item.status];
          return (
            <li
              key={item.key}
              className={`bg-surface border rounded-xl p-3.5 space-y-1.5 ${s.border}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {s.icon}
                  <span className="text-sm font-semibold text-ink">
                    {item.label}
                  </span>
                </div>
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-md shrink-0 ${s.badge}`}
                >
                  {s.label}
                </span>
              </div>
              <p className="text-xs font-semibold text-ink tabular-nums">
                Nilai: {item.valueText}
              </p>
              <p className="text-xs text-ink-muted leading-relaxed">
                {item.reason}
              </p>
            </li>
          );
        })}
      </ul>

      <p className="text-xs text-ink-muted leading-relaxed">
        Catatan teknis: Ringkasan ini membaca nilai input terhadap ambang
        klinis untuk membantu menjelaskan hasil prediksi model SVC non-linear.
      </p>
    </div>
  );
};

export default RiskDrivers;
