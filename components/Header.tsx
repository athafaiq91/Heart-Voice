import React from 'react';

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <nav className="bg-transparent border-b border-[#26282a] flex items-center justify-between px-[120px] py-[20px]">
        {/* Logo */}
        <div className="relative h-[45px] w-[201px]">
          <div className="absolute left-0 top-[2px] w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff2b56] to-[#e11d48] flex items-center justify-center">
            <span className="text-white text-xl">♥</span>
          </div>
          <p className="absolute left-[53px] top-[4px]">
            <span className="text-white text-lg font-extrabold">Heart</span>
            <span className="text-[#ec2951] text-lg font-medium">Voice</span>
            <br />
            <span className="text-[#868686] text-[10px] tracking-wide font-medium">Heart Monitor</span>
          </p>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-[40px]">
          <div className="flex gap-[26px] text-lg font-semibold">
            <a href="#features" className="text-white hover:text-[#ff2b56] transition-colors">Fitur Unggulan</a>
            <a href="#how-it-works" className="text-[#fafdf2] hover:text-[#ff2b56] transition-colors">Cara Kerja</a>
            <a href="#demo" className="text-[#fafdf2] hover:text-[#ff2b56] transition-colors">Simulasi Live</a>
            <a href="#quiz" className="text-[#fafdf2] hover:text-[#ff2b56] transition-colors">Tes Risiko</a>
          </div>
          <button className="bg-[#f72752] flex items-center gap-2 px-6 py-3.5 rounded-xl hover:bg-[#e11d48] transition-colors">
            <img src="/assets/vector.svg" alt="" className="w-5 h-5" />
            <span className="text-white text-lg font-semibold whitespace-nowrap">Mulai Cek Gratis</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
