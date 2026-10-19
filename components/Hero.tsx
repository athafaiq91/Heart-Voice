import React from 'react';

export default function Hero() {
  return (
    <section className="relative text-center pt-[191px]">
      <div className="absolute left-1/2 top-[191px] -translate-x-1/2 w-[692px]">
        <p className="font-['Plus_Jakarta_Sans'] font-bold text-[70px] leading-[0] text-white mb-0">Dengarkan Detak</p>
        <p className="font-['Plus_Jakarta_Sans'] font-bold text-[70px] leading-[0] text-white mb-0">Jantungmu dengan</p>
        <p className="font-['Plus_Jakarta_Sans'] font-bold text-[70px] mb-0">
          <span className="text-[#f72752]">Heart</span>
          <span className="text-white">Voice</span>
        </p>
        <p className="mt-4">
          <span className="font-['Plus_Jakarta_Sans'] font-bold leading-[0.7] text-[70px]"><br /></span>
          <span className="font-['Plus_Jakarta_Sans'] font-light leading-[0.7] text-[15px] text-white">Pantau kesehatan jantung secara real-time, analisis ritme EKG presisi berbasis</span>
        </p>
        <p className="font-['Plus_Jakarta_Sans'] font-light leading-[1.5] mb-0 text-[15px]">kecerdasan buatan, dan dapatkan rekomendasi medis pribadi langsung dari</p>
        <p className="font-['Plus_Jakarta_Sans'] font-light leading-[1.5] text-[15px]">perangkatmu.</p>
      </div>
    </section>
  );
}
