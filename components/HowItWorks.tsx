import React from "react";
import { Activity, ClipboardList, HeartPulse } from "lucide-react";

const STEPS = [
  {
    number: 1,
    icon: Activity,
    title: "Coba Simulasi Monitor EKG",
    desc: "Gunakan panel simulasi untuk melihat cara kerja antarmuka BPM dan gelombang EKG pada kondisi istirahat maupun aktivitas ringan.",
  },
  {
    number: 2,
    icon: ClipboardList,
    title: "Masukkan 13 Parameter Klinis",
    desc: "Isi usia, tekanan darah, kolesterol, gula darah puasa, dan hasil pemeriksaan jantung pada formulir penilaian risiko di bawah.",
  },
  {
    number: 3,
    icon: HeartPulse,
    title: "Tinjau Skor Risiko dan Tindak Lanjut",
    desc: "Backend memproses data lewat model Machine Learning lalu menampilkan persentase risiko, saran kesehatan, dan kontak darurat.",
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section
      id="alur"
      className="py-12 sm:py-16 px-4 sm:px-6 scroll-mt-20 print:hidden"
    >
      <div className="max-w-5xl mx-auto border border-line/50 rounded-2xl p-6 sm:p-8 lg:p-10 bg-surface">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-2">
            Alur Penggunaan
          </h2>
          <p className="text-sm sm:text-base text-ink-muted">
            Tiga tahap dari simulasi tampilan hingga membaca hasil prediksi
            model.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.number}
                className="bg-surface-alt border border-line/40 rounded-xl p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-lg bg-surface border border-line/50 text-rose-700 dark:text-rose-300 flex items-center justify-center">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-ink-muted tabular-nums">
                    Langkah {step.number}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {step.desc}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
