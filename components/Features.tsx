import React from "react";
import { Activity, ClipboardCheck, ShieldAlert } from "lucide-react";

const CAPABILITIES = [
  {
    icon: Activity,
    title: "Simulasi Monitor Ritme EKG",
    desc: "Memperagakan perubahan angka BPM, estimasi HRV, serta animasi gelombang EKG Lead I pada skenario istirahat dan aktivitas ringan.",
  },
  {
    icon: ClipboardCheck,
    title: "Prediksi Risiko 13 Parameter Klinis",
    desc: "Mengirim 13 variabel medis (usia, tekanan darah, kolesterol, hasil EKG istirahat, dan lainnya) ke backend FastAPI untuk dihitung oleh model Support Vector Classifier.",
  },
  {
    icon: ShieldAlert,
    title: "Rekomendasi Terprioritas & Kontak Darurat",
    desc: "Menampilkan meteran probabilitas 0-100%, saran tindak lanjut sesuai nilai yang dimasukkan, tanda bahaya, serta nomor darurat medis Indonesia (119/112).",
  },
];

const Features: React.FC = () => {
  return (
    <section
      id="kemampuan"
      className="py-14 sm:py-20 px-4 sm:px-6 border-t border-line/30 scroll-mt-20 print:hidden"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink leading-snug mb-3">
            Apa yang Dapat Dilakukan Aplikasi Ini
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            HeartVoice memisahkan simulasi antarmuka pemantauan jantung dan
            modul penilaian risiko berbasis data klinis UCI Cleveland agar
            batasan prototipe tetap jelas bagi pengguna maupun penguji.
          </p>
        </div>

        <ul className="lg:col-span-7 space-y-4">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                className="bg-surface border border-line/50 rounded-xl p-5 flex gap-4 items-start"
              >
                <span className="bg-surface-alt border border-line/50 text-rose-700 dark:text-rose-300 w-11 h-11 rounded-lg flex items-center justify-center shrink-0">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Features;
