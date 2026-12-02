import React from "react";
import {
  Activity,
  AlertCircle,
  Apple,
  Droplet,
  Heart,
  Stethoscope,
  TrendingDown,
  Wind,
} from "lucide-react";

interface HealthRecommendationsProps {
  values: Record<string, number | "">;
}

type Priority = "high" | "medium" | "low";

interface Recommendation {
  icon: React.ReactNode;
  title: string;
  description: string;
  priority: Priority;
}

const ICON = "w-5 h-5";

// Menyusun daftar saran klinis berbasis aturan deterministik sesuai ambang faktor risiko kardiovaskular.
const buildRecommendations = (
  raw: Record<string, number | "">
): Recommendation[] => {
  const v = (k: string) => Number(raw[k]);
  const age = v("age");
  const trestbps = v("trestbps");
  const chol = v("chol");
  const thalach = v("thalach");
  const oldpeak = v("oldpeak");
  const list: Recommendation[] = [];

  list.push({
    icon: <Stethoscope className={ICON} aria-hidden="true" />,
    title: "Temui dokter spesialis jantung",
    description:
      "Hasil analisis menunjukkan potensi penyakit jantung. Jadwalkan pemeriksaan ke dokter jantung untuk konfirmasi diagnosis dan penentuan tindakan.",
    priority: "high",
  });

  if (v("cp") === 0 || v("exang") === 1) {
    const reasons = [
      v("cp") === 0 ? "nyeri dada tipe angina khas" : null,
      v("exang") === 1 ? "angina saat berolahraga" : null,
    ]
      .filter(Boolean)
      .join(" dan ");
    list.push({
      icon: <AlertCircle className={ICON} aria-hidden="true" />,
      title: "Waspadai nyeri dada",
      description: `Anda melaporkan ${reasons}. Hentikan aktivitas berat sampai diperiksa. Segera ke IGD bila nyeri dada muncul saat istirahat, menjalar ke lengan atau rahang, atau disertai sesak dan keringat dingin.`,
      priority: "high",
    });
  }

  // Ambang tekanan darah: >=140 mmHg hipertensi (prioritas tinggi), 120-139 mmHg di atas normal.
  if (trestbps >= 140) {
    list.push({
      icon: <Activity className={ICON} aria-hidden="true" />,
      title: "Turunkan tekanan darah",
      description: `Tekanan darah Anda ${trestbps} mmHg, termasuk hipertensi. Batasi garam (kurang dari 5 gram per hari), kurangi stres, dan tanyakan ke dokter soal obat antihipertensi. Pantau tekanan darah di rumah.`,
      priority: "high",
    });
  } else if (trestbps >= 120) {
    list.push({
      icon: <Activity className={ICON} aria-hidden="true" />,
      title: "Pantau tekanan darah",
      description: `Tekanan darah Anda ${trestbps} mmHg, di atas normal. Kurangi garam, rutin bergerak, dan cek tekanan darah berkala.`,
      priority: "medium",
    });
  }

  // Ambang kolesterol total: >=240 mg/dL tinggi, 200-239 mg/dL batas atas normal.
  if (chol >= 240) {
    list.push({
      icon: <Droplet className={ICON} aria-hidden="true" />,
      title: "Turunkan kolesterol",
      description: `Kolesterol Anda ${chol} mg/dL, tergolong tinggi. Kurangi gorengan, lemak jenuh, dan jeroan. Perbanyak oat, sayur, kacang, dan ikan. Tanyakan ke dokter apakah perlu statin.`,
      priority: "high",
    });
  } else if (chol >= 200) {
    list.push({
      icon: <Droplet className={ICON} aria-hidden="true" />,
      title: "Jaga kolesterol",
      description: `Kolesterol Anda ${chol} mg/dL, batas atas normal. Atur pola makan dan ulangi cek lipid dalam 3-6 bulan.`,
      priority: "medium",
    });
  }

  if (v("fbs") === 1) {
    list.push({
      icon: <TrendingDown className={ICON} aria-hidden="true" />,
      title: "Periksa dan kendalikan gula darah",
      description:
        "Gula darah puasa Anda di atas 120 mg/dL. Lakukan tes HbA1c untuk menilai risiko diabetes, dan kurangi gula serta karbohidrat olahan.",
      priority: "high",
    });
  }

  if (v("restecg") === 1 || v("restecg") === 2) {
    list.push({
      icon: <Activity className={ICON} aria-hidden="true" />,
      title: "Bahas hasil EKG dengan dokter",
      description:
        v("restecg") === 2
          ? "EKG menunjukkan kemungkinan hipertrofi ventrikel kiri. Dokter biasanya meminta ekokardiografi untuk menilai ukuran dan fungsi jantung."
          : "EKG menunjukkan abnormalitas gelombang ST-T. Minta dokter menilai apakah perlu tes treadmill atau pemeriksaan lanjutan.",
      priority: "high",
    });
  }

  if (v("slope") === 3 || oldpeak >= 2) {
    list.push({
      icon: <TrendingDown className={ICON} aria-hidden="true" />,
      title: "Respons jantung saat latihan tidak ideal",
      description: `Segmen ST ${
        v("slope") === 3 ? "downsloping" : "berubah"
      }${
        oldpeak >= 2 ? ` dengan depresi ST ${oldpeak}` : ""
      } bisa menandakan aliran darah jantung berkurang saat beraktivitas. Evaluasi lanjutan oleh kardiolog sangat disarankan.`,
      priority: "high",
    });
  }

  if (v("thal") === 7) {
    list.push({
      icon: <Heart className={ICON} aria-hidden="true" />,
      title: "Aliran darah terganggu saat stres",
      description:
        "Uji talium menunjukkan reversible defect, artinya sebagian otot jantung kurang darah saat beban. Tanyakan ke dokter soal angiografi atau CT koroner.",
      priority: "high",
    });
  } else if (v("thal") === 6) {
    list.push({
      icon: <Heart className={ICON} aria-hidden="true" />,
      title: "Tindak lanjut hasil talium",
      description:
        "Fixed defect menandakan area jantung dengan kelainan menetap. Kontrol berkala ke dokter untuk memantau fungsi jantung.",
      priority: "medium",
    });
  }

  if (v("ca") >= 1) {
    list.push({
      icon: <Heart className={ICON} aria-hidden="true" />,
      title: `${v("ca")} pembuluh utama terdeteksi bermasalah`,
      description:
        "Semakin banyak pembuluh utama yang terdampak, semakin penting evaluasi dan terapi dini. Diskusikan opsi pengobatan dengan kardiolog.",
      priority: v("ca") >= 2 ? "high" : "medium",
    });
  }

  if (age >= 55) {
    list.push({
      icon: <Heart className={ICON} aria-hidden="true" />,
      title: "Cek jantung rutin",
      description: `Pada usia ${age} tahun, lakukan cek EKG dan profil lipid setidaknya sekali setahun.`,
      priority: "medium",
    });
  }

  // Perkiraan HR maksimum (220 - usia): <70% menandakan kapasitas latihan rendah.
  const maxHr = 220 - age;
  if (maxHr > 0 && thalach / maxHr < 0.7) {
    list.push({
      icon: <Wind className={ICON} aria-hidden="true" />,
      title: "Kapasitas latihan rendah",
      description: `Detak maksimum ${thalach} bpm jauh di bawah perkiraan untuk usia Anda (sekitar ${maxHr} bpm). Mulai olahraga ringan seperti jalan kaki 20-30 menit dan naikkan bertahap, hanya setelah dokter mengizinkan.`,
      priority: "medium",
    });
  }

  list.push({
    icon: <Apple className={ICON} aria-hidden="true" />,
    title: "Gaya hidup sehat jantung",
    description:
      "Berhenti merokok, batasi alkohol, jaga berat badan, tidur 7-8 jam, dan pilih pola makan tinggi sayur, buah, dan biji-bijian utuh.",
    priority: "low",
  });

  const order: Record<Priority, number> = { high: 0, medium: 1, low: 2 };
  return list.sort((a, b) => order[a.priority] - order[b.priority]);
};

const STYLE: Record<
  Priority,
  { card: string; icon: string; badge: string; label: string }
> = {
  high: {
    card: "border-red-700/50 dark:border-red-400/50 bg-red-50/70 dark:bg-red-950/30",
    icon: "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300",
    badge: "bg-red-700 text-white",
    label: "Prioritas tinggi",
  },
  medium: {
    card: "border-yellow-700/50 dark:border-yellow-400/50 bg-yellow-50/70 dark:bg-yellow-950/25",
    icon: "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300",
    badge: "bg-yellow-700 text-white",
    label: "Prioritas sedang",
  },
  low: {
    card: "border-line/60 bg-surface-alt",
    icon: "bg-surface text-ink",
    badge: "bg-slate-700 text-white",
    label: "Umum",
  },
};

const HealthRecommendations: React.FC<HealthRecommendationsProps> = ({
  values,
}) => {
  const items = buildRecommendations(values);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-ink">
          Rekomendasi sesuai data Anda
        </h3>
        <p className="text-sm text-ink-muted">
          Disusun dari nilai yang Anda masukkan, diurutkan dari yang paling
          mendesak.
        </p>
      </div>

      <ul className="space-y-3">
        {items.map((rec) => {
          const s = STYLE[rec.priority];
          return (
            <li
              key={rec.title}
              className={`border rounded-xl p-4 flex gap-4 ${s.card}`}
            >
              <div
                className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${s.icon}`}
              >
                {rec.icon}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h4 className="font-semibold text-ink">{rec.title}</h4>
                  <span
                    className={`text-xs font-medium px-2.5 py-0.5 rounded-md ${s.badge}`}
                  >
                    {s.label}
                  </span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {rec.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="text-xs text-ink-muted">
        Rekomendasi ini bersifat edukatif dan bukan pengganti diagnosis atau
        pengobatan dari dokter.
      </p>
    </div>
  );
};

export default HealthRecommendations;
