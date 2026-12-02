import React from "react";
import { Activity, ClipboardList } from "lucide-react";

const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="max-w-4xl mx-auto pt-12 sm:pt-16 lg:pt-20 pb-10 px-4 sm:px-6 text-center print:hidden"
    >
      <h1 className="text-[clamp(2rem,4.5vw,3.4rem)] font-bold tracking-tight mb-5 leading-[1.15] text-ink">
        Pantau Simulasi EKG dan Nilai Risiko Jantung dengan{" "}
        <span className="text-rose-700 dark:text-rose-300">HeartVoice</span>
      </h1>

      <p className="text-ink-muted max-w-2xl mx-auto mb-8 text-sm sm:text-base leading-relaxed">
        Prototipe aplikasi web untuk mensimulasikan tampilan monitor EKG dan
        menghitung skor risiko penyakit jantung koroner dari 13 parameter klinis
        menggunakan model Machine Learning.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href="#cek-risiko"
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white px-6 py-3 rounded-lg text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 dark:focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <ClipboardList size={17} aria-hidden="true" />
          Isi Formulir Penilaian Risiko
        </a>
        <a
          href="#simulasi"
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 border border-line bg-surface hover:bg-surface-alt text-ink px-6 py-3 rounded-lg text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 dark:focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <Activity size={17} aria-hidden="true" />
          Lihat Simulasi EKG
        </a>
      </div>
    </section>
  );
};

export default Hero;
