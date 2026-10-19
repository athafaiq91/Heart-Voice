import React from 'react';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-16">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="flex flex-col items-center gap-3 max-w-[672px] mx-auto mb-16">
          <h2 className="text-[#00f2fe] text-xs font-bold tracking-[1.2px] uppercase">
            Langkah Mudah
          </h2>
          <p className="text-white text-4xl font-extrabold text-center tracking-tight leading-[40px]">
            Cara Kerja HeartVoice dalam 3 Langkah
          </p>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="backdrop-blur-sm bg-[rgba(18,21,27,0.75)] border border-[#1f2937] rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-4 right-6 text-[60px] font-extrabold text-[rgba(31,41,55,0.5)] leading-none">
              01
            </div>
            <div className="w-10 h-10 rounded-lg bg-[rgba(255,43,86,0.2)] flex items-center justify-center">
              <span className="text-[#ff2b56] text-base">{'\uF3CF'}</span>
            </div>
            <h3 className="text-white text-xl font-bold mt-5 mb-3">
              Buka Aplikasi / Web
            </h3>
            <p className="text-[#9ca3af] text-sm leading-[22.75px]">
              Akses platform HeartVoice dari smartphone atau laptop kamu tanpa perlu instalasi alat tambahan yang rumit.
            </p>
          </div>

          {/* Step 2 */}
          <div className="backdrop-blur-sm bg-[rgba(18,21,27,0.75)] border border-[#1f2937] rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-4 right-6 text-[60px] font-extrabold text-[rgba(31,41,55,0.5)] leading-none">
              02
            </div>
            <div className="w-10 h-10 rounded-lg bg-[rgba(0,242,254,0.2)] flex items-center justify-center">
              <span className="text-[#00f2fe] text-base">{'\uF21E'}</span>
            </div>
            <h3 className="text-white text-xl font-bold mt-5 mb-3">
              Jalankan Pindaian
            </h3>
            <p className="text-[#9ca3af] text-sm leading-[22.75px]">
              Letakkan jari pada area sensor/kamera atau sambungkan perangkat pintar kamu untuk memulai pengukuran EKG 15 detik.
            </p>
          </div>

          {/* Step 3 */}
          <div className="backdrop-blur-sm bg-[rgba(18,21,27,0.75)] border border-[#1f2937] rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-4 right-6 text-[60px] font-extrabold text-[rgba(31,41,55,0.5)] leading-none">
              03
            </div>
            <div className="w-10 h-10 rounded-lg bg-[rgba(16,185,129,0.2)] flex items-center justify-center">
              <span className="text-[#34d399] text-base">{'\uF481'}</span>
            </div>
            <h3 className="text-white text-xl font-bold mt-5 mb-3">
              Dapatkan Hasil AI
            </h3>
            <p className="text-[#9ca3af] text-sm leading-[22.75px]">
              Dapatkan analisis lengkap mengenai tingkat stres jantung, ketepatan ritme, serta saran kesehatan instan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
