import React from "react";
import { ArrowDownRight, ArrowUpRight, History, Trash2 } from "lucide-react";
import { HistoryEntry } from "../src/quizUtils.ts";

interface RiskHistoryProps {
  entries: HistoryEntry[];
  onLoadEntry: (entry: HistoryEntry) => void;
  onDeleteEntry: (id: string) => void;
  onClearAll: () => void;
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 dark:focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

const formatTimestamp = (iso: string): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const RiskHistory: React.FC<RiskHistoryProps> = ({
  entries,
  onLoadEntry,
  onDeleteEntry,
  onClearAll,
}) => {
  return (
    <div className="mt-10 pt-8 border-t border-line/40 space-y-4 print:hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <History
            size={20}
            className="text-rose-700 dark:text-rose-300 shrink-0"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-lg font-bold text-ink">
              Riwayat Penilaian Tersimpan
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted">
              Disimpan lokal di browser ini (maksimal 10 pemeriksaan terakhir)
              untuk membandingkan perubahan skor.
            </p>
          </div>
        </div>

        {entries.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg border border-line bg-surface hover:bg-surface-alt text-xs font-semibold text-ink inline-flex items-center gap-1.5 transition self-start sm:self-auto ${FOCUS_RING}`}
          >
            <Trash2 size={14} aria-hidden="true" />
            Hapus Semua
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <div className="bg-surface-alt border border-dashed border-line/60 rounded-xl p-4 text-xs sm:text-sm text-ink-muted">
          Belum ada riwayat pemeriksaan tersimpan di browser ini. Kirim formulir
          di atas untuk menyimpan dan membandingkan hasil dari waktu ke waktu.
        </div>
      ) : (
        <ul className="space-y-3">
          {entries.map((entry, idx) => {
            const pct = entry.probability * 100;
            // Riwayat diurutkan terbaru ke terlama, sehingga idx + 1 adalah pemeriksaan sebelumnya.
            const prev = entries[idx + 1];
            const deltaPct = prev ? (entry.probability - prev.probability) * 100 : null;
            const isPositive = entry.prediction === 1;

            return (
              <li
                key={entry.id}
                className="bg-surface-alt border border-line/60 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-ink tabular-nums">
                      {pct.toFixed(1)}%
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                        isPositive
                          ? "bg-red-700 text-white"
                          : "bg-green-700 text-white"
                      }`}
                    >
                      {isPositive ? "Terindikasi risiko" : "Tidak terdeteksi"}
                    </span>
                    {deltaPct !== null && (
                      <span className="text-xs font-medium text-ink-muted inline-flex items-center gap-1 tabular-nums">
                        {deltaPct >= 0 ? (
                          <ArrowUpRight
                            size={14}
                            className="text-red-700 dark:text-red-300"
                            aria-hidden="true"
                          />
                        ) : (
                          <ArrowDownRight
                            size={14}
                            className="text-green-700 dark:text-green-400"
                            aria-hidden="true"
                          />
                        )}
                        {deltaPct >= 0 ? "+" : ""}
                        {deltaPct.toFixed(1)}% dibanding pemeriksaan sebelumnya
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-ink-muted">
                    {formatTimestamp(entry.timestamp)} | Usia{" "}
                    {entry.values.age} thn | TD {entry.values.trestbps} mm Hg |
                    Kolesterol {entry.values.chol} mg/dL
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onLoadEntry(entry)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-lg border border-line bg-surface hover:bg-canvas text-xs font-semibold text-ink transition ${FOCUS_RING}`}
                  >
                    Muat ke Form
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    aria-label={`Hapus riwayat ${formatTimestamp(entry.timestamp)}`}
                    className={`min-h-[44px] min-w-[44px] px-3 py-2 rounded-lg border border-line bg-surface hover:bg-canvas text-ink inline-flex items-center justify-center transition ${FOCUS_RING}`}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default RiskHistory;
