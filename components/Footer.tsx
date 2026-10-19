import React from 'react';

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-[#1f2937] px-9 py-12">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-[#ff2b56] text-lg">{'\uF21E'}</span>
              <span className="text-white text-lg font-bold">HeartVoice</span>
            </div>
            <p className="text-[#9ca3af] text-xs leading-[19.5px] max-w-sm">
              Platform AI pemantau kesehatan detak jantung digital generasi terbaru yang memberikan analisis cepat, akurat, dan mudah diakses di mana saja.
            </p>
            <div className="bg-[rgba(17,24,39,0.6)] border border-[#1f2937] rounded-lg p-3 max-w-md">
              <p className="text-[#6b7280] text-[11px] leading-4">
                <span className="font-bold">Sanggahan Medis:</span>
                <span className="font-normal"> HeartVoice ditujukan untuk pemantauan gaya hidup dan simulasi kesehatan pribadi. Hasil dari aplikasi ini bukan pengganti pertimbangan klinis atau diagnosis medis dari dokter spesialis jantung profesional.</span>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-semibold">Navigasi</h4>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="text-[#9ca3af] text-xs hover:text-white transition-colors">
                  Fitur Utama
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-[#9ca3af] text-xs hover:text-white transition-colors">
                  Cara Kerja
                </a>
              </li>
              <li>
                <a href="#demo" className="text-[#9ca3af] text-xs hover:text-white transition-colors">
                  Simulasi Live Demo
                </a>
              </li>
              <li>
                <a href="#quiz" className="text-[#9ca3af] text-xs hover:text-white transition-colors">
                  Cek Risiko Jantung
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Help */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-semibold">Kontak & Bantuan</h4>
            <ul className="space-y-2">
              <li className="text-[#9ca3af] text-xs">Pusat Bantuan</li>
              <li className="text-[#9ca3af] text-xs">Kebijakan Privasi Data</li>
              <li className="text-[#9ca3af] text-xs">Syarat & Ketentuan</li>
              <li className="text-[#9ca3af] text-xs">support@heartvoice.id</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[rgba(31,41,55,0.8)] pt-8">
          <p className="text-[#6b7280] text-xs">
            © 2026 HeartVoice Health Tech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
