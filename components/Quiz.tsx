import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Printer,
  RefreshCw,
  RotateCcw,
  Square,
  Volume2,
} from "lucide-react";
import {
  buildPredictPayload,
  buildSpeechSummary,
  clearHistory,
  deleteHistoryEntry,
  formatApiError,
  formatSubmittedValue,
  HistoryEntry,
  loadHistory,
  NUMERIC,
  PredictResult,
  QuizValues,
  saveHistoryEntry,
  SELECT,
  TEST_PRESETS,
  TestPreset,
  validateQuizValues,
} from "../src/quizUtils.ts";
import RiskGauge from "./RiskGauge";
import RiskDrivers from "./RiskDrivers";
import HealthRecommendations from "./HealthRecommendations";
import FollowUpAdvice from "./FollowUpAdvice";
import EmergencyContacts from "./EmergencyContacts";
import RiskHistory from "./RiskHistory";

type ServerStatus = "checking" | "ready" | "degraded" | "offline";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 dark:focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

const Quiz: React.FC = () => {
  const [values, setValues] = useState<QuizValues>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<PredictResult | null>(null);
  const [resultTimestamp, setResultTimestamp] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [serverStatus, setServerStatus] = useState<ServerStatus>("checking");
  const [serverNote, setServerNote] = useState<string>(
    "Memeriksa kesiapan server prediksi..."
  );
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadHistory());
  const [speaking, setSpeaking] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const speechSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const checkHealth = useCallback(async (signal?: AbortSignal) => {
    setServerStatus("checking");
    setServerNote("Memeriksa kesiapan server prediksi...");
    try {
      const res = await fetch("/api/health", { signal });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.model_loaded) {
        setServerStatus("ready");
        setServerNote("Server FastAPI dan model ML siap digunakan.");
        return;
      }
      setServerStatus("degraded");
      setServerNote(
        data?.detail
          ? `Server aktif, tetapi model belum termuat: ${String(data.detail)}`
          : "Server aktif, tetapi model ML belum siap."
      );
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setServerStatus("offline");
      setServerNote(
        "Server prediksi belum terhubung (jalankan uvicorn backend.main:app --port 8000)."
      );
    }
  }, []);

  useEffect(() => {
    // Batalkan request /api/health jika komponen dilepas sebelum respons datang.
    const controller = new AbortController();
    checkHealth(controller.signal);
    return () => controller.abort();
  }, [checkHealth]);

  const setVal = (key: string, v: number | "") => {
    stopSpeech();
    setValues((prev) => ({ ...prev, [key]: v }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setResult(null);
    setResultTimestamp(null);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateQuizValues(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setError(
        `Masih ada ${Object.keys(errors).length} parameter yang belum lengkap atau di luar rentang valid.`
      );
      return;
    }

    stopSpeech();
    setLoading(true);
    setError(null);
    setFieldErrors({});
    setResult(null);

    try {
      const payload = buildPredictPayload(values);
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        // FastAPI 422 mengirim detail sebagai array objek, bukan string tunggal.
        throw new Error(formatApiError(data?.detail, res.status));
      }

      const data: PredictResult = await res.json();
      const nowIso = new Date().toISOString();
      setResult(data);
      setResultTimestamp(nowIso);
      setServerStatus("ready");
      setServerNote("Server FastAPI dan model ML siap digunakan.");

      const updated = saveHistoryEntry({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: nowIso,
        prediction: data.prediction,
        probability: data.probability,
        values: payload,
      });
      setHistory(updated);

      // Jeda 50 ms memberi waktu DOM merender blok hasil sebelum digulir ke layar.
      setTimeout(() => {
        resultRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 50);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat memproses prediksi.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    stopSpeech();
    setValues({});
    setFieldErrors({});
    setResult(null);
    setResultTimestamp(null);
    setError(null);
  };

  const handleApplyPreset = (preset: TestPreset) => {
    stopSpeech();
    setValues(preset.values);
    setFieldErrors({});
    setResult(null);
    setResultTimestamp(null);
    setError(null);
  };

  const handleToggleSpeech = () => {
    if (!result || !speechSupported) return;
    if (speaking) {
      stopSpeech();
      return;
    }
    const text = buildSpeechSummary(
      result.probability,
      result.prediction,
      values
    );
    // Bersihkan antrean ucapan sebelumnya agar pembacaan Web Speech API tidak bertumpuk.
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "id-ID";
    utterance.rate = 0.98;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleLoadHistory = (entry: HistoryEntry) => {
    stopSpeech();
    setValues(entry.values);
    setFieldErrors({});
    setError(null);
    setResult({
      prediction: entry.prediction,
      probability: entry.probability,
    });
    setResultTimestamp(entry.timestamp);
    setTimeout(() => {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  const handleDeleteHistory = (id: string) => {
    setHistory(deleteHistoryEntry(id));
  };

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
  };

  const filledCount = [...NUMERIC, ...SELECT].filter(
    (q) => values[q.key] !== "" && values[q.key] !== undefined
  ).length;
  const totalCount = NUMERIC.length + SELECT.length;

  return (
    <section
      id="cek-risiko"
      className="py-12 sm:py-16 px-4 sm:px-6 scroll-mt-20 print:py-0 print:px-0"
    >
      <div className="max-w-4xl mx-auto bg-surface border border-line/60 rounded-2xl p-5 sm:p-8 lg:p-10 print:border-none print:p-0">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line/30 pb-6 print:hidden">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-2">
              Penilaian Risiko Penyakit Jantung
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed max-w-2xl">
              Lengkapi 13 parameter klinis berikut untuk menghitung estimasi
              risiko penyakit jantung koroner. Disusun sebagai intake klinis
              bantu dokter, bukan pengganti diagnosis medis.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {TEST_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className={`min-h-[44px] px-3 py-2 rounded-lg border border-line bg-surface-alt hover:bg-canvas text-xs font-semibold text-ink transition ${FOCUS_RING}`}
              >
                {preset.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleReset}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg border border-line bg-surface hover:bg-surface-alt text-xs font-semibold text-ink inline-flex items-center gap-1.5 transition ${FOCUS_RING}`}
            >
              <RotateCcw size={14} aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {/* Indikator status kesiapan backend / model ML sebelum formulir dikirim. */}
        <div
          role="status"
          aria-live="polite"
          className={`mb-6 rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm print:hidden ${
            serverStatus === "ready"
              ? "border-green-700/50 dark:border-green-400/50 bg-green-50/70 dark:bg-green-950/25 text-ink"
              : serverStatus === "checking"
              ? "border-line/60 bg-surface-alt text-ink-muted"
              : "border-red-700/60 dark:border-red-400/60 bg-red-50/70 dark:bg-red-950/30 text-ink"
          }`}
        >
          <div className="flex items-center gap-2.5">
            {serverStatus === "checking" && (
              <Loader2
                size={16}
                className="animate-spin shrink-0 text-ink-muted"
                aria-hidden="true"
              />
            )}
            {serverStatus === "ready" && (
              <CheckCircle2
                size={16}
                className="shrink-0 text-green-700 dark:text-green-400"
                aria-hidden="true"
              />
            )}
            {(serverStatus === "degraded" || serverStatus === "offline") && (
              <AlertCircle
                size={16}
                className="shrink-0 text-red-700 dark:text-red-300"
                aria-hidden="true"
              />
            )}
            <span>{serverNote}</span>
          </div>

          {serverStatus !== "ready" && serverStatus !== "checking" && (
            <button
              type="button"
              onClick={() => checkHealth()}
              className={`min-h-[44px] px-3 py-1.5 rounded-lg border border-line bg-surface hover:bg-surface-alt text-xs font-semibold text-ink inline-flex items-center gap-1.5 shrink-0 transition ${FOCUS_RING}`}
            >
              <RefreshCw size={14} aria-hidden="true" />
              Coba Cek Lagi
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-8 print:hidden">
          <div className="flex items-center justify-between text-xs font-medium text-ink-muted">
            <span>
              Kelengkapan data:{" "}
              <strong className="text-ink tabular-nums">
                {filledCount}/{totalCount}
              </strong>{" "}
              parameter terisi
            </span>
            <span>Semua kolom wajib diisi</span>
          </div>

          <fieldset className="space-y-4">
            <legend className="text-base font-semibold text-ink mb-2">
              1. Pengukuran Numerik
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {NUMERIC.map((q) => {
                const inputId = `field-${q.key}`;
                const err = fieldErrors[q.key];
                return (
                  <div
                    key={q.key}
                    className={`bg-surface-alt border rounded-xl p-4 ${
                      err
                        ? "border-red-700 dark:border-red-400"
                        : "border-line/60"
                    }`}
                  >
                    <label
                      htmlFor={inputId}
                      className="text-sm font-semibold text-ink block mb-1"
                    >
                      {q.label}{" "}
                      <span className="text-ink-muted font-normal">
                        ({q.unit})
                      </span>
                    </label>
                    <p
                      id={`${inputId}-hint`}
                      className="text-xs text-ink-muted mb-2.5 leading-relaxed"
                    >
                      {q.hint}
                    </p>
                    <input
                      id={inputId}
                      type="number"
                      min={q.min}
                      max={q.max}
                      step={q.step ?? "1"}
                      placeholder={`Rentang ${q.min}-${q.max}`}
                      aria-invalid={Boolean(err)}
                      aria-describedby={
                        err ? `${inputId}-err` : `${inputId}-hint`
                      }
                      value={values[q.key] ?? ""}
                      onChange={(e) =>
                        setVal(
                          q.key,
                          e.target.value === "" ? "" : Number(e.target.value)
                        )
                      }
                      className={`w-full min-h-[44px] bg-surface border border-line rounded-lg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted ${FOCUS_RING}`}
                    />
                    {err && (
                      <p
                        id={`${inputId}-err`}
                        className="mt-2 text-xs font-medium text-red-700 dark:text-red-300 flex items-center gap-1.5"
                      >
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{err}</span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="text-base font-semibold text-ink mb-2">
              2. Riwayat &amp; Hasil Pemeriksaan Kategorikal
            </legend>
            <div className="space-y-4">
              {SELECT.map((q) => {
                const labelId = `label-${q.key}`;
                const err = fieldErrors[q.key];
                const gridCols =
                  q.columns === "compact"
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                    : "grid-cols-1 sm:grid-cols-2";

                return (
                  <div
                    key={q.key}
                    role="group"
                    aria-labelledby={labelId}
                    aria-describedby={`${labelId}-hint`}
                    className={`bg-surface-alt border rounded-xl p-4 ${
                      err
                        ? "border-red-700 dark:border-red-400"
                        : "border-line/60"
                    }`}
                  >
                    <p
                      id={labelId}
                      className="text-sm font-semibold text-ink mb-1"
                    >
                      {q.label}
                    </p>
                    <p
                      id={`${labelId}-hint`}
                      className="text-xs text-ink-muted mb-3 leading-relaxed"
                    >
                      {q.hint}
                    </p>
                    <div className={`grid ${gridCols} gap-2.5`}>
                      {q.options.map((o) => {
                        const selected = values[q.key] === o.value;
                        return (
                          <button
                            key={o.value}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setVal(q.key, o.value)}
                            className={`min-h-[44px] rounded-lg py-2.5 px-3.5 text-xs sm:text-sm font-medium text-left transition border ${FOCUS_RING} ${
                              selected
                                ? "bg-brand text-white border-brand font-semibold"
                                : "bg-surface border-line text-ink hover:bg-canvas"
                            }`}
                          >
                            {o.label}
                          </button>
                        );
                      })}
                    </div>
                    {err && (
                      <p className="mt-2.5 text-xs font-medium text-red-700 dark:text-red-300 flex items-center gap-1.5">
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{err}</span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </fieldset>

          {error && (
            <div
              role="alert"
              className="border border-red-700 dark:border-red-400 bg-red-50 dark:bg-red-950/40 rounded-xl p-4 text-sm text-red-800 dark:text-red-200 flex items-start gap-2.5"
            >
              <AlertCircle
                size={18}
                className="shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full min-h-[48px] bg-brand hover:bg-brand-hover text-white py-3.5 px-6 rounded-xl font-semibold text-sm sm:text-base transition disabled:opacity-60 disabled:cursor-not-allowed ${FOCUS_RING}`}
          >
            {loading
              ? "Sedang menghitung skor risiko..."
              : "Analisis Risiko & Lihat Rekomendasi"}
          </button>
        </form>

        {!result && !loading && (
          <div className="mt-6 border border-dashed border-line/60 rounded-xl p-4 text-xs sm:text-sm text-ink-muted print:hidden">
            Hasil prediksi probabilitas, faktor pendorong risiko, meteran
            risiko, dan rekomendasi medis akan muncul di area ini setelah
            formulir dikirim.
          </div>
        )}

        {result && (
          <div
            ref={resultRef}
            className="mt-10 space-y-6 pt-8 border-t border-line/40 print:mt-0 print:pt-0 print:border-none"
          >
            {/* Header ringkas khusus lembar cetak PDF agar dokter melihat konteks & tanggal pemeriksaan. */}
            <div className="hidden print:block border-b border-line pb-4 mb-4">
              <h1 className="text-xl font-bold text-ink">
                Ringkasan Skrining Risiko Jantung HeartVoice
              </h1>
              <p className="text-xs text-ink-muted mt-1">
                Waktu pemeriksaan:{" "}
                {resultTimestamp
                  ? new Date(resultTimestamp).toLocaleString("id-ID", {
                      dateStyle: "long",
                      timeStyle: "short",
                    })
                  : "-"}
              </p>
            </div>

            <div className="bg-surface-alt border border-line/60 rounded-xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted mb-1.5">
                    {result.prediction === 1 ? (
                      <AlertCircle
                        size={16}
                        className="text-red-700 dark:text-red-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle2
                        size={16}
                        className="text-green-700 dark:text-green-400"
                        aria-hidden="true"
                      />
                    )}
                    <span>Hasil Skor Risiko Model</span>
                  </div>

                  <p className="text-2xl sm:text-3xl font-bold text-ink">
                    {result.prediction === 1
                      ? "Terindikasi potensi penyakit jantung"
                      : "Tidak terdeteksi potensi penyakit jantung"}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0 print:hidden">
                  <button
                    type="button"
                    disabled={!speechSupported}
                    onClick={handleToggleSpeech}
                    aria-pressed={speaking}
                    title={
                      speechSupported
                        ? "Bacakan ringkasan hasil penilaian dengan suara browser"
                        : "Browser ini tidak mendukung pembacaan suara otomatis"
                    }
                    className={`min-h-[44px] px-4 py-2.5 rounded-lg border border-line bg-surface hover:bg-canvas text-ink text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed ${FOCUS_RING}`}
                  >
                    {speaking ? (
                      <>
                        <Square size={15} aria-hidden="true" />
                        Hentikan Suara
                      </>
                    ) : (
                      <>
                        <Volume2 size={16} aria-hidden="true" />
                        Bacakan Ringkasan
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className={`min-h-[44px] px-4 py-2.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition ${FOCUS_RING}`}
                  >
                    <Printer size={16} aria-hidden="true" />
                    Cetak / Simpan PDF
                  </button>
                </div>
              </div>

              <p className="text-xs text-ink-muted mt-3">
                *Hasil ini adalah keluaran model klasifikasi untuk skrining
                awal, bukan diagnosis final. Konfirmasi dengan pemeriksaan
                dokter.
              </p>
            </div>

            {/* Tabel 13 parameter yang dimasukkan saat dicetak/simpan PDF untuk dibawa ke dokter. */}
            <div className="hidden print:block border border-line/60 rounded-xl p-4">
              <h2 className="text-sm font-bold text-ink mb-3">
                Data 13 Parameter Klinis yang Dimasukkan
              </h2>
              <table className="w-full text-xs border-collapse">
                <tbody>
                  {[...NUMERIC, ...SELECT].map((q) => (
                    <tr key={q.key} className="border-t border-line/30">
                      <td className="py-1.5 pr-3 font-medium text-ink">
                        {q.label}
                      </td>
                      <td className="py-1.5 text-ink-muted text-right">
                        {formatSubmittedValue(q.key, values[q.key])}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <RiskGauge probability={result.probability} values={values} />

            <RiskDrivers values={values} />

            {/* Rekomendasi terperinci hanya ditampilkan saat prediksi positif (ambang >= 50%). */}
            {result.prediction === 1 && (
              <HealthRecommendations values={values} />
            )}

            <FollowUpAdvice
              values={values}
              detected={result.prediction === 1}
            />

            <EmergencyContacts />
          </div>
        )}

        <RiskHistory
          entries={history}
          onLoadEntry={handleLoadHistory}
          onDeleteEntry={handleDeleteHistory}
          onClearAll={handleClearHistory}
        />
      </div>
    </section>
  );
};

export default Quiz;
