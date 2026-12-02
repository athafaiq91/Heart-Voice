export type PredictResult = {
  prediction: number;
  probability: number;
};

export type QuizValues = Record<string, number | "">;

export interface NumericQuestion {
  key: string;
  label: string;
  unit: string;
  hint: string;
  min: number;
  max: number;
  step?: string;
}

export interface SelectQuestion {
  key: string;
  label: string;
  hint: string;
  columns: "compact" | "wide";
  options: { label: string; value: number }[];
}

export type DriverStatus = "elevated" | "watch" | "normal";

export interface RiskDriverItem {
  key: string;
  label: string;
  valueText: string;
  status: DriverStatus;
  reason: string;
}

export interface HistoryEntry {
  id: string;
  timestamp: string;
  prediction: number;
  probability: number;
  values: Record<string, number>;
}

export const HISTORY_STORAGE_KEY = "hv-risk-history";
const MAX_HISTORY_ITEMS = 10;

// Batas numerik diselaraskan dengan rentang klinis wajar & sebaran data latih UCI agar model RBF tidak mengekstrapolasi nilai ekstrem.
export const NUMERIC: NumericQuestion[] = [
  {
    key: "age",
    label: "Usia pasien",
    unit: "tahun",
    hint: "Usia dewasa saat pemeriksaan berlangsung (rentang klinis wajar 18 sampai 90 tahun).",
    min: 18,
    max: 90,
  },
  {
    key: "trestbps",
    label: "Tekanan darah istirahat",
    unit: "mm Hg",
    hint: "Angka atas (sistolik) pada tensimeter saat duduk tenang, misalnya 120 pada 120/80 mm Hg (rentang 70 sampai 220 mm Hg).",
    min: 70,
    max: 220,
  },
  {
    key: "chol",
    label: "Kadar kolesterol serum",
    unit: "mg/dL",
    hint: "Hasil cek darah kolesterol total di lembar lab; normal < 200 mg/dL (rentang 85 sampai 600 mg/dL).",
    min: 85,
    max: 600,
  },
  {
    key: "thalach",
    label: "Detak jantung maksimum tercapai",
    unit: "bpm",
    hint: "Denyut nadi tertinggi saat uji olahraga/treadmill (rentang fisiologis 60 sampai 210 bpm).",
    min: 60,
    max: 210,
  },
  {
    key: "oldpeak",
    label: "Depresi ST (oldpeak) akibat latihan",
    unit: "mm",
    hint: "Penurunan garis ST pada grafik EKG saat berolahraga dibanding saat istirahat (rentang 0 sampai 6,5 mm).",
    min: 0,
    max: 6.5,
    step: "0.1",
  },
];

// Nilai numerik pada SELECT mengikuti kode asli dataset UCI Cleveland sebelum dipetakan backend.
export const SELECT: SelectQuestion[] = [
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

export interface TestPreset {
  id: "low" | "medium" | "high";
  label: string;
  values: Record<string, number>;
}

// Tiga profil contoh uji yang sudah diverifikasi terhadap model SVC (rendah ~14.4%, sedang ~37.5%, tinggi ~55.2%).
export const TEST_PRESETS: TestPreset[] = [
  {
    id: "low",
    label: "Contoh Rendah",
    values: {
      age: 42,
      sex: 0,
      cp: 2,
      trestbps: 116,
      chol: 182,
      fbs: 0,
      restecg: 0,
      thalach: 176,
      exang: 0,
      oldpeak: 0.0,
      slope: 0,
      ca: 0,
      thal: 3,
    },
  },
  {
    id: "medium",
    label: "Contoh Sedang",
    values: {
      age: 56,
      sex: 1,
      cp: 2,
      trestbps: 134,
      chol: 235,
      fbs: 0,
      restecg: 0,
      thalach: 148,
      exang: 0,
      oldpeak: 1.2,
      slope: 1,
      ca: 0,
      thal: 6,
    },
  },
  {
    id: "high",
    label: "Contoh Tinggi",
    values: {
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
    },
  },
];

// Contoh uji default tetap mengacu pada profil berisiko tinggi (backend/sample_request.json).
export const DEMO_SAMPLE: Record<string, number> = TEST_PRESETS[2].values;

export const validateQuizValues = (
  values: QuizValues
): Record<string, string> => {
  const errors: Record<string, string> = {};
  for (const q of NUMERIC) {
    const raw = values[q.key];
    if (raw === "" || raw === undefined || !Number.isFinite(Number(raw))) {
      errors[q.key] = `${q.label} wajib diisi angka yang valid.`;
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

export const buildPredictPayload = (
  values: QuizValues
): Record<string, number> => {
  const payload: Record<string, number> = {};
  for (const q of [...NUMERIC, ...SELECT]) {
    payload[q.key] = Number(values[q.key]);
  }
  return payload;
};

// Mengubah payload error FastAPI (string atau array validasi 422) menjadi pesan teks terbaca.
export const formatApiError = (detail: unknown, status: number): string => {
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

export const formatSubmittedValue = (
  key: string,
  val: number | "" | undefined
): string => {
  if (val === "" || val === undefined) return "-";
  const numQ = NUMERIC.find((q) => q.key === key);
  if (numQ) return `${val} ${numQ.unit}`;

  const selQ = SELECT.find((q) => q.key === key);
  if (selQ) {
    const match = selQ.options.find((o) => o.value === Number(val));
    return match ? match.label : String(val);
  }
  return String(val);
};

// Mengevaluasi tiap parameter terhadap ambang klinis agar alasan di balik skor mudah dijelaskan.
export const analyzeRiskDrivers = (values: QuizValues): RiskDriverItem[] => {
  const n = (k: string) => Number(values[k]);
  const items: RiskDriverItem[] = [];

  const bp = n("trestbps");
  if (bp >= 140) {
    items.push({
      key: "trestbps",
      label: "Tekanan darah istirahat",
      valueText: `${bp} mm Hg`,
      status: "elevated",
      reason: "Masuk kategori hipertensi (>= 140 mm Hg) yang membebani pembuluh arteri.",
    });
  } else if (bp >= 120) {
    items.push({
      key: "trestbps",
      label: "Tekanan darah istirahat",
      valueText: `${bp} mm Hg`,
      status: "watch",
      reason: "Berada di atas batas ideal (< 120 mm Hg) sehingga perlu dipantau.",
    });
  } else {
    items.push({
      key: "trestbps",
      label: "Tekanan darah istirahat",
      valueText: `${bp} mm Hg`,
      status: "normal",
      reason: "Berada dalam rentang sistolik normal (< 120 mm Hg).",
    });
  }

  const chol = n("chol");
  if (chol >= 240) {
    items.push({
      key: "chol",
      label: "Kolesterol serum",
      valueText: `${chol} mg/dL`,
      status: "elevated",
      reason: "Tergolong tinggi (>= 240 mg/dL), meningkatkan risiko plak koroner.",
    });
  } else if (chol >= 200) {
    items.push({
      key: "chol",
      label: "Kolesterol serum",
      valueText: `${chol} mg/dL`,
      status: "watch",
      reason: "Berada di batas atas normal (200-239 mg/dL).",
    });
  } else {
    items.push({
      key: "chol",
      label: "Kolesterol serum",
      valueText: `${chol} mg/dL`,
      status: "normal",
      reason: "Berada di bawah batas aman 200 mg/dL.",
    });
  }

  const fbs = n("fbs");
  items.push({
    key: "fbs",
    label: "Gula darah puasa",
    valueText: fbs === 1 ? "> 120 mg/dL" : "<= 120 mg/dL",
    status: fbs === 1 ? "elevated" : "normal",
    reason:
      fbs === 1
        ? "Gula darah puasa tinggi mempercepat gangguan pembuluh darah koroner."
        : "Tidak melebihi ambang 120 mg/dL.",
  });

  const cp = n("cp");
  if (cp === 0) {
    items.push({
      key: "cp",
      label: "Tipe nyeri dada",
      valueText: "Angina khas",
      status: "elevated",
      reason: "Nyeri dada khas angina berkaitan langsung dengan suplai darah jantung.",
    });
  } else if (cp === 3) {
    items.push({
      key: "cp",
      label: "Tipe nyeri dada",
      valueText: "Asimptomatik",
      status: "watch",
      reason: "Pada dataset Cleveland, kasus tanpa gejala khas sering berasosiasi dengan temuan positif diam-diam.",
    });
  } else {
    items.push({
      key: "cp",
      label: "Tipe nyeri dada",
      valueText: formatSubmittedValue("cp", cp),
      status: "normal",
      reason: "Keluhan nyeri tidak mengarah ke angina koroner khas.",
    });
  }

  const exang = n("exang");
  items.push({
    key: "exang",
    label: "Angina akibat latihan",
    valueText: exang === 1 ? "Ya" : "Tidak",
    status: exang === 1 ? "elevated" : "normal",
    reason:
      exang === 1
        ? "Nyeri muncul saat beban kerja jantung meningkat."
        : "Tidak ada keluhan nyeri dada yang dipicu latihan.",
  });

  const oldpeak = n("oldpeak");
  const slope = n("slope");
  if (oldpeak >= 2 || slope === 3) {
    items.push({
      key: "st_response",
      label: "Respons segmen ST latihan",
      valueText: `oldpeak ${oldpeak} mm, ${formatSubmittedValue("slope", slope)}`,
      status: "elevated",
      reason: "Depresi ST besar atau kemiringan downsloping menandakan stres iskemik saat latihan.",
    });
  } else if (oldpeak >= 1 || slope === 1) {
    items.push({
      key: "st_response",
      label: "Respons segmen ST latihan",
      valueText: `oldpeak ${oldpeak} mm, ${formatSubmittedValue("slope", slope)}`,
      status: "watch",
      reason: "Perubahan segmen ST moderat perlu dikonfirmasi dengan dokter.",
    });
  } else {
    items.push({
      key: "st_response",
      label: "Respons segmen ST latihan",
      valueText: `oldpeak ${oldpeak} mm, Upsloping`,
      status: "normal",
      reason: "Segmen ST merespons latihan tanpa penurunan bermakna.",
    });
  }

  const thal = n("thal");
  if (thal === 7) {
    items.push({
      key: "thal",
      label: "Uji stres talium",
      valueText: "Reversible defect",
      status: "elevated",
      reason: "Menunjukkan bagian otot jantung kekurangan aliran darah saat beban.",
    });
  } else if (thal === 6) {
    items.push({
      key: "thal",
      label: "Uji stres talium",
      valueText: "Fixed defect",
      status: "watch",
      reason: "Menandakan kelainan perfusi menetap yang perlu dipantau berkala.",
    });
  } else {
    items.push({
      key: "thal",
      label: "Uji stres talium",
      valueText: "Normal",
      status: "normal",
      reason: "Aliran darah talium normal saat istirahat dan beban.",
    });
  }

  const ca = n("ca");
  items.push({
    key: "ca",
    label: "Pembuluh arteri tervisualisasi",
    valueText: `${ca} pembuluh`,
    status: ca >= 2 ? "elevated" : ca === 1 ? "watch" : "normal",
    reason:
      ca >= 1
        ? "Pembuluh yang terdeteksi bermasalah pada fluoroskopi meningkatkan bobot risiko."
        : "Tidak ada penyumbatan pembuluh utama yang terdeteksi.",
  });

  const restecg = n("restecg");
  items.push({
    key: "restecg",
    label: "EKG istirahat",
    valueText: formatSubmittedValue("restecg", restecg),
    status: restecg >= 1 ? "watch" : "normal",
    reason:
      restecg >= 1
        ? "Terdapat kelainan gelombang ST-T atau indikasi hipertrofi ventrikel."
        : "Gelombang EKG istirahat berada dalam batas normal.",
  });

  const age = n("age");
  const thalach = n("thalach");
  const maxHr = 220 - age;
  if (age >= 55) {
    items.push({
      key: "age",
      label: "Faktor usia",
      valueText: `${age} tahun`,
      status: "watch",
      reason: "Risiko penyakit jantung meningkat seiring usia >= 55 tahun.",
    });
  }
  if (maxHr > 0 && thalach / maxHr < 0.7) {
    items.push({
      key: "thalach",
      label: "Detak jantung maksimum",
      valueText: `${thalach} bpm`,
      status: "watch",
      reason: `Di bawah 70% estimasi maksimum usia (~${maxHr} bpm).`,
    });
  }

  const rank: Record<DriverStatus, number> = {
    elevated: 0,
    watch: 1,
    normal: 2,
  };
  return items.sort((a, b) => rank[a.status] - rank[b.status]);
};

export interface ProbabilitySummary {
  headline: string;
  elevatedItems: string[];
  watchItems: string[];
  normalItems: string[];
}

export const buildProbabilitySummary = (
  probability: number,
  values: QuizValues
): ProbabilitySummary => {
  const pct = Math.min(100, Math.max(0, probability * 100));
  const pctLabel = `${pct.toFixed(1)}%`;
  const drivers = analyzeRiskDrivers(values);

  const elevatedItems = drivers
    .filter((d) => d.status === "elevated")
    .map((d) => `${d.label} (${d.valueText})`);
  const watchItems = drivers
    .filter((d) => d.status === "watch")
    .map((d) => `${d.label} (${d.valueText})`);
  const normalItems = drivers
    .filter((d) => d.status === "normal")
    .map((d) => `${d.label} (${d.valueText})`);

  let headline = "";
  if (pct >= 50) {
    headline = `Skor ${pctLabel} melewati ambang 50% (Risiko Tinggi) karena ditemukan ${elevatedItems.length} faktor perhatian tinggi dan ${watchItems.length} faktor batas atas yang mendorong klasifikasi ke arah positif.`;
  } else if (pct >= 30) {
    headline = `Skor ${pctLabel} berada di zona Risiko Sedang (30-50%). Hasil belum melewati ambang positif 50%, tetapi ada ${elevatedItems.length + watchItems.length} faktor di atas batas ideal yang membuat probabilitas tidak turun ke zona rendah.`;
  } else {
    headline = `Skor ${pctLabel} berada di zona Risiko Rendah (< 30%) karena ${normalItems.length} parameter utama berada dalam batas normal sehingga jarak ke batas risiko tinggi cukup jauh.`;
  }

  return { headline, elevatedItems, watchItems, normalItems };
};

export const buildSpeechSummary = (
  probability: number,
  prediction: number,
  values: QuizValues
): string => {
  const pct = Math.min(100, Math.max(0, probability * 100));
  const zoneLabel =
    pct < 30 ? "Risiko Rendah" : pct < 50 ? "Risiko Sedang" : "Risiko Tinggi";
  const statusText =
    prediction === 1
      ? "terindikasi potensi penyakit jantung"
      : "tidak terdeteksi potensi penyakit jantung";

  const summary = buildProbabilitySummary(probability, values);
  const topFactors = [...summary.elevatedItems, ...summary.watchItems].slice(
    0,
    3
  );
  const factorSentence =
    topFactors.length > 0
      ? `Faktor utama yang perlu diperhatikan meliputi ${topFactors.join(", ")}.`
      : "Seluruh parameter utama Anda berada dalam batas normal.";

  const adviceSentence =
    prediction === 1
      ? "Disarankan menjadwalkan pemeriksaan lanjutan ke dokter spesialis jantung."
      : "Tetap jaga pola hidup sehat dan lakukan pemeriksaan berkala.";

  return `Hasil penilaian HeartVoice: ${statusText}, dengan probabilitas ${pct.toFixed(1)} persen pada kategori ${zoneLabel}. ${factorSentence} ${adviceSentence} Ingat bahwa hasil ini adalah skrining awal, bukan diagnosis dokter.`;
};

// Parameter storage dapat disuntikkan agar unit test berjalan tanpa DOM browser.
export const loadHistory = (
  storage: Pick<Storage, "getItem"> | undefined = typeof window !== "undefined"
    ? window.localStorage
    : undefined
): HistoryEntry[] => {
  if (!storage) return [];
  try {
    const raw = storage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveHistoryEntry = (
  entry: HistoryEntry,
  storage: Pick<Storage, "getItem" | "setItem"> | undefined = typeof window !==
  "undefined"
    ? window.localStorage
    : undefined
): HistoryEntry[] => {
  const existing = loadHistory(storage);
  // Prepend entri terbaru dan batasi 10 item agar localStorage tetap ringan.
  const next = [entry, ...existing].slice(0, MAX_HISTORY_ITEMS);
  if (storage) {
    try {
      storage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Abaikan kegagalan quota storage agar alur hasil prediksi tidak terganggu.
    }
  }
  return next;
};

export const deleteHistoryEntry = (
  id: string,
  storage: Pick<Storage, "getItem" | "setItem"> | undefined = typeof window !==
  "undefined"
    ? window.localStorage
    : undefined
): HistoryEntry[] => {
  const next = loadHistory(storage).filter((item) => item.id !== id);
  if (storage) {
    try {
      storage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Abaikan kegagalan storage.
    }
  }
  return next;
};

export const clearHistory = (
  storage: Pick<Storage, "removeItem"> | undefined = typeof window !==
  "undefined"
    ? window.localStorage
    : undefined
): void => {
  if (!storage) return;
  try {
    storage.removeItem(HISTORY_STORAGE_KEY);
  } catch {
    // Abaikan kegagalan storage.
  }
};
