import React, { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, RotateCcw } from "lucide-react";
import RiskGauge from "./RiskGauge";
import HealthRecommendations from "./HealthRecommendations";
import FollowUpAdvice from "./FollowUpAdvice";
import EmergencyContacts from "./EmergencyContacts";

type PredictResult = { prediction: number; probability: number };

interface NumericQuestion {
  key: string;
  label: string;
  unit: string;
  hint: string;
  min: number;
  max: number;
  step?: string;
}

interface SelectQuestion {
  key: string;
  label: string;
  hint: string;
  columns: "compact" | "wide";
  options: { label: string; value: number }[];
}

const NUMERIC: NumericQuestion[] = [
  {
    key: "age",
    label: "Usia pasien",
    unit: "tahun",
    hint: "Usia saat pemeriksaan berlangsung (rentang yang didukung 15 sampai 120 tahun).",
    min: 15,
    max: 120,
  },
  {
    key: "trestbps",
    label: "Tekanan darah istirahat",
    unit: "mm Hg",
    hint: "Angka atas (sistolik) pada tensimeter saat duduk tenang, misalnya 120 pada 120/80 mm Hg.",
    min: 50,
    max: 300,
  },
  {
    key: "chol",
    label: "Kadar kolesterol serum",
    unit: "mg/dL",
    hint: "Hasil cek darah kolesterol total di lembar lab (nilai normal umumnya di bawah 200 mg/dL).",
    min: 50,
    max: 1000,
  },
  {
    key: "thalach",
    label: "Detak jantung maksimum tercapai",
    unit: "bpm",
    hint: "Denyut nadi tertinggi yang dicapai saat uji olahraga/treadmill atau aktivitas fisik maksimal.",
    min: 50,
    max: 250,
  },
  {
    key: "oldpeak",
    label: "Depresi ST (oldpeak) akibat latihan",
    unit: "mm",
    hint: "Penurunan garis ST pada grafik EKG saat berolahraga dibanding saat istirahat (0 berarti tidak turun).",
    min: 0,
    max: 10,
    step: "0.1",
  },
];

// Nilai numerik pada SELECT mengikuti kode asli dataset UCI Cleveland sebelum dipetakan backend.
const SELECT: SelectQuestion[] = [
  {
    key: "sex",
    label: "Jenis kelamin pasien",
    hint: "Jenis kelamin biologis pasien, karena profil risiko jantung berbeda antara pria dan wanita.",
    columns: "compact",
    options: [
      { label: "Laki-laki", value: 1 },
      { label: "Perempuan", value: 0 },
    ],
  },
  {
    key: "cp",
    label: "Tipe nyeri dada utama",
    hint: "Keluhan nyeri dada yang paling sering dirasakan, apakah muncul saat beraktivitas atau tidak terkait jantung.",
    columns: "wide",
    options: [
      {
        label: "Angina khas (terkait penurunan aliran darah jantung)",
        value: 0,
      },
      { label: "Angina atipikal (tidak khas jantung)", value: 1 },
      { label: "Nyeri non-anginal (mis. spasme esofagus)", value: 2 },
      { label: "Asimptomatik (tanpa keluhan nyeri dada)", value: 3 },
    ],
  },
  {
    key: "fbs",
    label: "Gula darah puasa > 120 mg/dL?",
    hint: "Hasil cek gula darah setelah puasa minimal 8 jam; pilih Ya bila nilainya di atas 120 mg/dL.",
    columns: "compact",
    options: [
      { label: "Ya", value: 1 },
      { label: "Tidak", value: 0 },
    ],
  },
  {
    key: "restecg",
    label: "Hasil EKG istirahat",
    hint: "Kesimpulan tertulis pada hasil rekam jantung (EKG) saat pasien dalam kondisi istirahat.",
    columns: "wide",
    options: [
      { label: "Tidak ada kelainan", value: 0 },
      { label: "Abnormalitas gelombang ST-T (irama non-normal)", value: 1 },
      { label: "Hipertrofi ventrikel kiri pasti atau mungkin", value: 2 },
    ],
  },
  {
    key: "exang",
    label: "Angina terinduksi latihan?",
    hint: "Apakah nyeri dada atau rasa tertekan di dada muncul ketika berolahraga atau berjalan cepat?",
    columns: "compact",
    options: [
      { label: "Ya", value: 1 },
      { label: "Tidak", value: 0 },
    ],
  },
  {
    // Nilai slope melompati angka 2 karena skema dataset sumber memakai kode 0, 1, dan 3.
    key: "slope",
    label: "Kemiringan segmen ST puncak latihan",
    hint: "Arah kemiringan garis ST pada grafik EKG saat puncak latihan fisik (tercantum di laporan uji treadmill).",
    columns: "wide",
    options: [
      { label: "Upsloping (respons latihan baik)", value: 0 },
      { label: "Flatsloping (perubahan datar/minimal)", value: 1 },
      { label: "Downsloping (indikasi respons kurang baik)", value: 3 },
    ],
  },
  {
    key: "ca",
    label: "Jumlah pembuluh arteri utama (0-3) tervisualisasi fluoroskopi",
    hint: "Jumlah pembuluh darah utama jantung yang terlihat jelas pada pemeriksaan foto pewarnaan (angiografi/fluoroskopi).",
    columns: "compact",
    options: [
      { label: "0 pembuluh", value: 0 },
      { label: "1 pembuluh", value: 1 },
      { label: "2 pembuluh", value: 2 },
      { label: "3 pembuluh", value: 3 },
    ],
  },
  {
    // Kode talium dataset UCI Cleveland menggunakan 3 (normal), 6 (fixed), dan 7 (reversible).
    key: "thal",
    label: "Hasil uji stres talium",
    hint: "Hasil pemindaian aliran darah otot jantung memakai zat pelacak talium saat istirahat dan beban latihan.",
    columns: "wide",
    options: [
      { label: "Normal", value: 3 },
      { label: "Fixed defect (kelainan menetap)", value: 6 },
      { label: "Reversible defect (aliran darah berkurang saat beban)", value: 7 },
    ],
  },
];

// Contoh uji diambil dari backend/sample_request.json untuk demo tanya-jawab tanpa mengisi manual.
const DEMO_SAMPLE: Record<string, number> = {
  age: 63,
  sex: 1,
  cp: 3,
  trestbps: 145,
  chol: 233,
  fbs: 1,
  restecg: 0,
  thalach: 150,
  exang: 0,
  oldpeak: 2.3,
  slope: 3,
  ca: 0,
  thal: 7,
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 dark:focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

const formatApiError = (detail: unknown, status: number): string => {
  if (typeof detail === "string" && detail.trim()) return detail;
  if (Array.isArray(detail) && detail.length > 0) {
    return detail
      .map((item) => {
        if (typeof item === "object" && item !== null && "msg" in item) {
          const loc = Array.isArray((item as { loc?: unknown[] }).loc)
            ? (item as { loc: unknown[] }).loc.slice(1).join(".")
            : "input";
          return `${loc}: ${String((item as { msg: unknown }).msg)}`;
        }
        return String(item);
      })
      .join("; ");
  }
  return `Gagal menghubungi server prediksi (kode ${status}). Pastikan backend FastAPI berjalan di port 8000.`;
};

const Quiz: React.FC = () => {
  const [values, setValues] = useState<Record<string, number | "">>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<PredictResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const setVal = (key: string, v: number | "") => {
    setValues((prev) => ({ ...prev, [key]: v }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setResult(null);
    setError(null);
  };

  const validateAll = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    for (const q of NUMERIC) {
      const raw = values[q.key];
      if (raw === "" || raw === undefined || Number.isNaN(Number(raw))) {
        errors[q.key] = `${q.label} wajib diisi.`;
        continue;
      }
      const num = Number(raw);
      if (num < q.min || num > q.max) {
        errors[q.key] = `Nilai harus antara ${q.min} sampai ${q.max} ${q.unit}.`;
      }
    }
    for (const q of SELECT) {
      if (values[q.key] === "" || values[q.key] === undefined) {
        errors[q.key] = `Pilih salah satu opsi untuk "${q.label}".`;
      }
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateAll();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setError(
        `Masih ada ${Object.keys(errors).length} parameter yang belum lengkap atau di luar rentang valid.`
      );
      return;
    }

    setLoading(true);
    setError(null);
    setFieldErrors({});
    setResult(null);

    try {
      const payload: Record<string, number> = {};
      for (const q of [...NUMERIC, ...SELECT]) {
        payload[q.key] = Number(values[q.key]);
      }

      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(formatApiError(data?.detail, res.status));
      }

      const data: PredictResult = await res.json();
      setResult(data);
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
    setValues({});
    setFieldErrors({});
    setResult(null);
    setError(null);
  };

  const handleFillDemo = () => {
    setValues(DEMO_SAMPLE);
    setFieldErrors({});
    setResult(null);
    setError(null);
  };

  const filledCount = [...NUMERIC, ...SELECT].filter(
    (q) => values[q.key] !== "" && values[q.key] !== undefined
  ).length;
  const totalCount = NUMERIC.length + SELECT.length;

  return (
    <section
      id="cek-risiko"
      className="py-12 sm:py-16 px-4 sm:px-6 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto bg-surface border border-line/60 rounded-2xl p-5 sm:p-8 lg:p-10">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line/30 pb-6">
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
            <button
              type="button"
              onClick={handleFillDemo}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg border border-line bg-surface-alt hover:bg-canvas text-xs font-semibold text-ink transition ${FOCUS_RING}`}
            >
              Isi Contoh Uji
            </button>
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

        <form onSubmit={handleSubmit} noValidate className="space-y-8">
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
                    {q.hint && (
                      <p
                        id={`${inputId}-hint`}
                        className="text-xs text-ink-muted mb-2.5 leading-relaxed"
                      >
                        {q.hint}
                      </p>
                    )}
                    <input
                      id={inputId}
                      type="number"
                      min={q.min}
                      max={q.max}
                      step={q.step ?? "1"}
                      placeholder={`Rentang ${q.min}-${q.max}`}
                      aria-invalid={Boolean(err)}
                      aria-describedby={
                        err
                          ? `${inputId}-err`
                          : q.hint
                          ? `${inputId}-hint`
                          : undefined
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
          <div className="mt-6 border border-dashed border-line/60 rounded-xl p-4 text-xs sm:text-sm text-ink-muted">
            Hasil prediksi probabilitas, meteran risiko, dan rekomendasi medis
            akan muncul di area ini setelah formulir dikirim.
          </div>
        )}

        {result && (
          <div ref={resultRef} className="mt-10 space-y-6 pt-8 border-t border-line/40">
            <div className="bg-surface-alt border border-line/60 rounded-xl p-5 sm:p-6 text-center">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted mb-2">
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

              <p className="text-xs text-ink-muted mt-3 max-w-xl mx-auto">
                *Hasil ini adalah keluaran model klasifikasi untuk skrining
                awal, bukan diagnosis final. Konfirmasi dengan pemeriksaan
                dokter.
              </p>
            </div>

            <RiskGauge probability={result.probability} />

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
      </div>
    </section>
  );
};

export default Quiz;
