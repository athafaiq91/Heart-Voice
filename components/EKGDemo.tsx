import React from 'react';

export default function EKGDemo() {
  return (
    <section id="demo" className="relative py-16">
      <div className="max-w-[950px] mx-auto">
        <div className="bg-[#111419] border border-[#f72752] rounded-[20px] overflow-hidden p-[60px] relative h-[429px]">
          {/* Left Panel - Heart Rate Display */}
          <div className="absolute left-[60px] top-[71.5px] bg-[rgba(17,24,39,0.6)] border border-[rgba(31,41,55,0.8)] rounded-2xl p-5 w-[260px]">
            <div className="mb-4">
              <span className="text-[#9ca3af] text-xs block mb-1">Detak Jantung (BPM)</span>
              <div className="flex items-baseline gap-2">
                <span className="text-white text-5xl font-extrabold tracking-tight">74</span>
                <span className="text-[#ff2b56] text-xs font-semibold">BPM</span>
              </div>
            </div>

            <div className="border-t border-[#1f2937] pt-3 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[#9ca3af] text-xs">Variabilitas (HRV):</span>
                <span className="text-[#e5e7eb] text-xs font-bold">-- ms</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#9ca3af] text-xs">Status Ritme:</span>
                <span className="bg-[#1f2937] text-[#9ca3af] text-[11px] font-semibold px-2 py-0.5 rounded">
                  Memindai...
                </span>
              </div>
            </div>
          </div>

          {/* Center - EKG Visualizer */}
          <div className="absolute left-[344.67px] top-[49px] right-[60px] h-[224px] bg-[rgba(0,0,0,0.7)] border border-[rgba(31,41,55,0.9)] rounded-2xl p-4 overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#ff2b56] rounded-full"></div>
                <span className="text-[#9ca3af] text-[11px]">EKG Channel I (Simulasi)</span>
              </div>
              <span className="text-[#9ca3af] text-[11px]">25 mm/s | 10 mm/mV</span>
            </div>

            <div className="h-32 relative overflow-hidden">
              <img 
                src="/assets/ekg-gelombang.png" 
                alt="EKG Wave" 
                className="absolute left-0 top-0 h-32 max-w-none"
              />
            </div>

            <div className="flex justify-between items-center mt-4">
              <span className="text-[#9ca3af] text-[11px]">Siap melakukan pemindaian...</span>
              <span className="text-[#9ca3af] text-[11px]">00:00</span>
            </div>
          </div>

          {/* Scan Button */}
          <button className="absolute left-1/2 -translate-x-1/2 bottom-[76.5px] bg-[#f72752] hover:bg-[#e11d48] px-8 py-4 rounded-xl flex items-center gap-2 transition-colors">
            <span className="text-white text-lg">{'\uF577'}</span>
            <span className="text-white text-sm font-bold">Mulai Pindai Jantung</span>
          </button>

          {/* Bottom Info Panel */}
          <div className="absolute left-[60px] top-[287px] w-[830px] border-t border-[#1f2937] pt-4">
            <div className="bg-[rgba(255,43,86,0.1)] border border-[rgba(255,43,86,0.2)] rounded-xl p-3 flex gap-3">
              <div className="bg-[rgba(255,43,86,0.2)] rounded-lg p-2 flex items-center justify-center">
                <span className="text-[#ff2b56] text-sm">{'\uE2CA'}</span>
              </div>
              <div>
                <span className="text-white text-xs font-bold block mb-1">Analisis AI HeartVoice</span>
                <p className="text-[#d1d5db] text-xs leading-4">
                  Klik tombol "Mulai Pindai Jantung" untuk melakukan analisis simulasi detak jantung dan ritme EKG secara otomatis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
