import React, { useEffect, useState } from "react";
import { Activity, Pause, Play, RotateCcw } from "lucide-react";

type SimMode = "rest" | "active";

const MODE_CONFIG: Record<
  SimMode,
  { label: string; minBpm: number; maxBpm: number; note: string }
> = {
  rest: {
    label: "Istirahat (70-82 BPM)",
    minBpm: 70,
    maxBpm: 82,
    note: "Rentang denyut istirahat normal orang dewasa",
  },
  active: {
    label: "Aktivitas Ringan (95-115 BPM)",
    minBpm: 95,
    maxBpm: 115,
    note: "Simulasi peningkatan denyut saat jalan cepat",
  },
};

const formatElapsed = (seconds: number) => {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
};

const EKGDemo: React.FC = () => {
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<SimMode>("rest");
  const [bpm, setBpm] = useState(74);
  const [elapsed, setElapsed] = useState(0);

  // Simulasi hanya memperbarui BPM dan timer saat pengguna mengaktifkan pemindaian.
  useEffect(() => {
    if (!running) return;
    const { minBpm, maxBpm } = MODE_CONFIG[mode];

    const interval = setInterval(() => {
      const nextBpm =
        Math.floor(Math.random() * (maxBpm - minBpm + 1)) + minBpm;
      setBpm(nextBpm);
      setElapsed((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [running, mode]);

  const handleModeChange = (nextMode: SimMode) => {
    setMode(nextMode);
    const { minBpm, maxBpm } = MODE_CONFIG[nextMode];
    setBpm(Math.round((minBpm + maxBpm) / 2));
  };

  const handleReset = () => {
    setRunning(false);
    setElapsed(0);
    const { minBpm, maxBpm } = MODE_CONFIG[mode];
    setBpm(Math.round((minBpm + maxBpm) / 2));
  };

  // Estimasi sederhana HRV untuk tujuan tampilan demo, bukan pengukuran medis langsung.
  const hrvEstimate = Math.max(18, Math.round(2800 / bpm));
  // Satu SVG memuat 3 siklus detak, sehingga durasi 1 putaran penuh = (3 * 60) / BPM rata-rata mode.
  const modeAvgBpm = (MODE_CONFIG[mode].minBpm + MODE_CONFIG[mode].maxBpm) / 2;
  const cycleDurationSec = (180 / modeAvgBpm).toFixed(2);

  return (
    <section
      id="simulasi"
      className="px-4 sm:px-6 pb-16 sm:pb-20 scroll-mt-20 print:hidden"
    >
      <div className="bg-surface border border-line/60 rounded-2xl p-4 sm:p-6 w-full max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4 sm:gap-5 mb-5">
          <div className="bg-surface-alt rounded-xl p-5 flex-1 border border-line/40">
            <p className="text-ink-muted text-xs font-medium mb-2">
              Detak Jantung (Simulasi)
            </p>
            <div className="flex items-end gap-2 mb-6">
              <span className="text-5xl sm:text-6xl font-bold text-ink leading-none tabular-nums">
                {bpm}
              </span>
              <span className="text-rose-700 dark:text-rose-300 font-semibold text-sm mb-1">
                BPM
              </span>
            </div>

            <div className="flex justify-between items-center text-sm border-t border-line/30 pt-3 mb-2.5">
              <span className="text-ink-muted">Variabilitas (HRV):</span>
              <span className="font-semibold text-ink tabular-nums">
                {hrvEstimate} ms
              </span>
            </div>

            <div className="flex justify-between items-center text-sm">
              <span className="text-ink-muted">Status:</span>
              <span className="bg-surface text-ink px-3 py-1 rounded-md text-xs font-medium border border-line/60 inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full ${
                    running
                      ? "bg-emerald-600 dark:bg-emerald-400"
                      : "bg-slate-400"
                  }`}
                />
                {running ? "Simulasi Aktif" : "Siap (Jeda)"}
              </span>
            </div>
          </div>

          <div className="bg-surface-alt rounded-xl p-5 flex-[2] border border-line/40 flex flex-col justify-between overflow-hidden">
            <div className="flex flex-wrap justify-between gap-2 text-xs text-ink-muted">
              <span className="font-medium text-ink">
                EKG Lead I (Gelombang Demo)
              </span>
              <span className="tabular-nums">25 mm/s | 10 mm/mV</span>
            </div>

            {/* Dua SVG identik disejajarkan (total lebar 200%) agar geseran -50% tersambung mulus. */}
            <div className="h-28 relative overflow-hidden flex items-center my-2">
              <div
                style={
                  running
                    ? { animationDuration: `${cycleDurationSec}s` }
                    : undefined
                }
                className={`absolute left-0 flex w-[200%] text-ekg ${
                  running ? "animate-ekg" : ""
                }`}
              >
                {[0, 1].map((idx) => (
                  <svg
                    key={idx}
                    width="50%"
                    height="80"
                    viewBox="0 0 500 80"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <polyline
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points="0,40 50,40 60,20 70,60 80,40 200,40 210,30 220,50 230,15 240,65 250,40 350,40 360,20 370,60 380,40 500,40"
                    />
                  </svg>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center text-xs text-ink-muted font-medium">
              <span>{MODE_CONFIG[mode].note}</span>
              <span className="tabular-nums font-semibold text-ink">
                {formatElapsed(elapsed)}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-surface-alt rounded-xl p-4 flex flex-col gap-4 border border-line/40">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <span className="bg-surface p-2.5 rounded-lg border border-line/60 text-rose-700 dark:text-rose-300 shrink-0">
                <Activity size={20} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-ink">
                  Kontrol Simulasi Monitor EKG
                </h2>
                <p className="text-xs text-ink-muted mt-0.5">
                  Pilih skenario ritme lalu tekan tombol untuk menjalankan atau
                  menjeda grafik simulasi.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setRunning((prev) => !prev)}
                className="flex-1 sm:flex-none min-h-[44px] bg-brand hover:bg-brand-hover text-white px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 dark:focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                {running ? (
                  <>
                    <Pause size={16} aria-hidden="true" />
                    Jeda Simulasi
                  </>
                ) : (
                  <>
                    <Play size={16} aria-hidden="true" />
                    Jalankan Simulasi
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                aria-label="Atur ulang timer simulasi"
                className="min-h-[44px] px-3.5 py-2.5 rounded-lg border border-line bg-surface hover:bg-surface-alt text-ink text-sm font-medium inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 dark:focus-visible:ring-rose-300"
              >
                <RotateCcw size={15} aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          <div
            role="group"
            aria-label="Skenario simulasi detak jantung"
            className="flex flex-wrap gap-2 pt-2 border-t border-line/30"
          >
            {(Object.keys(MODE_CONFIG) as SimMode[]).map((key) => {
              const active = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleModeChange(key)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 dark:focus-visible:ring-rose-300 ${
                    active
                      ? "bg-brand text-white border-brand"
                      : "bg-surface text-ink border-line hover:bg-surface-alt"
                  }`}
                >
                  {MODE_CONFIG[key].label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-ink-muted mt-3.5 px-1">
          Catatan: Panel di atas adalah simulasi visual untuk demonstrasi
          antarmuka, bukan pembacaan sensor PPG/kamera secara langsung.
        </p>
      </div>
    </section>
  );
};

export default EKGDemo;
