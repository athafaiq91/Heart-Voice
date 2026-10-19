import React from 'react';

export default function Features() {
  return (
    <section id="features" className="relative py-[136px]">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="flex flex-col items-center gap-3 max-w-[672px] mx-auto mb-16">
          <h2 className="text-[#ff2b56] text-xs font-bold tracking-[1.2px] uppercase">
            Fitur Canggih
          </h2>
          <p className="text-white text-4xl font-extrabold text-center tracking-tight leading-[40px]">
            Solusi Lengkap Pemantau Kesehatan<br />Jantung Digital
          </p>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {/* Feature 1 */}
          <div className="bg-[rgba(18,21,27,0.75)] border border-[#1f2937] rounded-2xl p-6 flex flex-col gap-2">
            <div className="w-12 h-12 rounded-xl bg-[rgba(255,43,86,0.1)] border border-[rgba(255,43,86,0.3)] flex items-center justify-center">
              <span className="text-[#ff2b56] text-xl">{'\uF83E'}</span>
            </div>
            <h3 className="text-white text-lg font-bold mt-3">
              Pindai Suara & EKG
            </h3>
            <p className="text-[#9ca3af] text-sm leading-[22.75px]">
              Deteksi gelombang detak jantung secara akurat dalam hitungan detik menggunakan sensor audio & kamera optik pintar.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-[rgba(18,21,27,0.75)] border border-[#1f2937] rounded-2xl p-6 flex flex-col gap-2">
            <div className="w-12 h-12 rounded-xl bg-[rgba(0,242,254,0.1)] border border-[rgba(0,242,254,0.3)] flex items-center justify-center">
              <span className="text-[#00f2fe] text-xl">{'\uF5DC'}</span>
            </div>
            <h3 className="text-white text-lg font-bold mt-3">
              Analisis Berbasis AI
            </h3>
            <p className="text-[#9ca3af] text-sm leading-[22.75px]">
              Algoritma cerdas yang menganalisis pola detak jantung (HRV) serta memberikan ringkasan suara laporan medis yang mudah dipahami.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-[rgba(18,21,27,0.75)] border border-[#1f2937] rounded-2xl p-6 flex flex-col gap-2">
            <div className="w-12 h-12 rounded-xl bg-[rgba(244,63,94,0.1)] border border-[rgba(244,63,94,0.3)] flex items-center justify-center">
              <span className="text-[#fb7185] text-xl">{'\uF0F3'}</span>
            </div>
            <h3 className="text-white text-lg font-bold mt-3">
              Peringatan Dini Aritmia
            </h3>
            <p className="text-[#9ca3af] text-sm leading-[22.75px]">
              Memberikan notifikasi seketika jika terdeteksi indikasi fibrilasi atrium, lonjakan takikardia, atau ketidakstabilan ritme.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-[rgba(18,21,27,0.75)] border border-[#1f2937] rounded-2xl p-6 flex flex-col gap-2">
            <div className="w-12 h-12 rounded-xl bg-[rgba(16,185,129,0.1)] border border-[rgba(16,185,129,0.3)] flex items-center justify-center">
              <span className="text-[#34d399] text-xl">{'\uF477'}</span>
            </div>
            <h3 className="text-white text-lg font-bold mt-3">
              Laporan PDF Dokter
            </h3>
            <p className="text-[#9ca3af] text-sm leading-[22.75px]">
              Ekspor riwayat data grafik EKG dan ringkasan detak jantung lengkap format PDF siap ditunjukkan ke dokter spesialis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
