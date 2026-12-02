import React from "react";
import { CalendarCheck, ClipboardList, ShieldCheck, Siren } from "lucide-react";

interface FollowUpAdviceProps {
  values: Record<string, number | "">;
  detected: boolean;
}

interface Block {
  icon: React.ReactNode;
  title: string;
  items: string[];
}

const ICON = "w-5 h-5";

const WARNING_SIGNS = [
  "Nyeri atau rasa tertekan di dada, terutama bila menjalar ke lengan kiri, leher, atau rahang",
  "Sesak napas mendadak, keringat dingin, mual, atau pusing berat",
  "Pingsan, atau jantung berdebar sangat cepat dan tidak mereda",
];

const positiveBlocks = (): Block[] => [
  {
    icon: <CalendarCheck className={ICON} aria-hidden="true" />,
    title: "Dalam 1-2 minggu",
    items: [
      "Buat janji dengan dokter spesialis jantung (kardiolog). Bila memakai BPJS, mulai dari faskes tingkat pertama untuk mendapat rujukan.",
      "Tanyakan pemeriksaan yang sesuai kondisi Anda, misalnya EKG, tes treadmill atau ekokardiografi, profil lipid, dan HbA1c. Jenisnya ditentukan dokter.",
      "Jangan memulai atau menghentikan obat sendiri sebelum berkonsultasi.",
    ],
  },
  {
    icon: <ClipboardList className={ICON} aria-hidden="true" />,
    title: "Yang perlu dibawa saat konsultasi",
    items: [
      "Hasil kuis ini beserta angka yang Anda masukkan.",
      "Daftar obat dan suplemen yang sedang dikonsumsi.",
      "Riwayat penyakit jantung, stroke, diabetes, atau darah tinggi di keluarga.",
      "Catatan kapan nyeri dada atau sesak muncul, berapa lama, dan apa pemicunya.",
    ],
  },
  {
    icon: <ShieldCheck className={ICON} aria-hidden="true" />,
    title: "Sambil menunggu pemeriksaan",
    items: [
      "Hindari olahraga berat dan angkat beban berat sampai dokter mengizinkan. Jalan santai umumnya aman bila tidak memicu nyeri.",
      "Berhenti merokok dan hindari asap rokok. Ini langkah paling berdampak untuk jantung.",
      "Catat tekanan darah di rumah setiap pagi bila punya alat ukur.",
      "Kurangi garam, gorengan, dan makanan olahan. Pilih sayur, buah, ikan, dan biji-bijian utuh.",
    ],
  },
];

// Meskipun prediksi negatif, faktor batas atas (>=120 mmHg, >=200 mg/dL, usia >=45) tetap disorot.
const negativeBlocks = (raw: Record<string, number | "">): Block[] => {
  const v = (k: string) => Number(raw[k]);
  const watch: string[] = [];
  if (v("trestbps") >= 120)
    watch.push(
      `Tekanan darah ${v("trestbps")} mmHg masih di atas normal. Pantau berkala.`
    );
  if (v("chol") >= 200)
    watch.push(
      `Kolesterol ${v("chol")} mg/dL di batas atas atau lebih. Atur pola makan dan cek ulang.`
    );
  if (v("fbs") === 1)
    watch.push(
      "Gula darah puasa tinggi. Periksa HbA1c untuk menyingkirkan diabetes."
    );
  if (v("age") >= 45)
    watch.push(
      `Di usia ${v("age")} tahun, risiko meningkat secara alami. Jangan lewatkan pemeriksaan rutin.`
    );

  const blocks: Block[] = [];

  if (watch.length > 0) {
    blocks.push({
      icon: <ClipboardList className={ICON} aria-hidden="true" />,
      title: "Hal yang tetap perlu diperhatikan dari data Anda",
      items: watch,
    });
  }

  blocks.push(
    {
      icon: <CalendarCheck className={ICON} aria-hidden="true" />,
      title: "Pemeriksaan berkala",
      items: [
        "Cek tekanan darah, kolesterol, dan gula darah setidaknya setahun sekali, atau lebih sering bila ada nilai yang sudah di atas normal.",
        "Ulangi kuis ini bila ada perubahan: berat badan naik, mulai merokok, atau muncul keluhan baru.",
        "Hasil ini bukan jaminan bebas penyakit. Bila ada keluhan, tetap periksa meski hasil kuis rendah.",
      ],
    },
    {
      icon: <ShieldCheck className={ICON} aria-hidden="true" />,
      title: "Menjaga jantung tetap sehat",
      items: [
        "Aktivitas fisik sedang sekitar 150 menit per minggu, misalnya jalan cepat atau bersepeda.",
        "Jaga berat badan ideal dan batasi garam, gula, serta lemak jenuh.",
        "Tidak merokok, batasi alkohol, tidur 7-8 jam, dan kelola stres.",
      ],
    }
  );

  return blocks;
};

const FollowUpAdvice: React.FC<FollowUpAdviceProps> = ({
  values,
  detected,
}) => {
  const blocks = detected ? positiveBlocks() : negativeBlocks(values);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-ink">
          {detected
            ? "Langkah lanjutan yang disarankan"
            : "Saran lanjutan untuk menjaga jantung"}
        </h3>
        <p className="text-sm text-ink-muted">
          {detected
            ? "Urutan tindakan setelah hasil ini muncul."
            : "Tidak terdeteksi potensi penyakit saat ini. Berikut cara menjaganya tetap stabil."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {blocks.map((b) => (
          <section
            key={b.title}
            className="bg-surface-alt border border-line/60 rounded-xl p-4"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-9 h-9 rounded-full bg-surface border border-line/50 text-rose-700 dark:text-rose-300 flex items-center justify-center shrink-0">
                {b.icon}
              </span>
              <h4 className="font-semibold text-ink">{b.title}</h4>
            </div>
            <ul className="space-y-2 pl-1">
              {b.items.map((item) => (
                <li
                  key={item}
                  className="text-sm text-ink-muted leading-relaxed flex gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-rose-700 dark:bg-rose-300 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="border border-red-700/60 dark:border-red-400/60 bg-red-50/70 dark:bg-red-950/30 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-9 h-9 rounded-full bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 flex items-center justify-center shrink-0">
              <Siren className={ICON} aria-hidden="true" />
            </span>
            <h4 className="font-semibold text-ink">
              Segera cari bantuan darurat bila muncul
            </h4>
          </div>
          <ul className="space-y-2 pl-1">
            {WARNING_SIGNS.map((s) => (
              <li
                key={s}
                className="text-sm text-ink leading-relaxed flex gap-2.5"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-red-700 dark:bg-red-400 shrink-0"
                />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default FollowUpAdvice;
