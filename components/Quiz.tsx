import React, { useState } from 'react';

export default function Quiz() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (question: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [question]: answer }));
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length === 3) {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setShowResult(false);
  };

  return (
    <section id="quiz" className="relative py-16">
      <div className="max-w-[834px] mx-auto">
        <div className="backdrop-blur-sm bg-[rgba(18,21,27,0.75)] border border-[#1f2937] rounded-3xl p-8 overflow-hidden">
          <div className="flex flex-col items-center gap-2 max-w-[576px] mx-auto mb-8">
            <span className="text-[#ff2b56] text-xs font-bold tracking-[1.2px] uppercase">
              Penilaian Cepat
            </span>
            <h2 className="text-white text-3xl font-extrabold text-center">
              Cek Profil Risiko Kesehatan Jantungmu
            </h2>
            <p className="text-[#9ca3af] text-sm text-center leading-5">
              Jawab 3 pertanyaan singkat di bawah ini untuk melihat perkiraan indikator kondisi jantungmu.
            </p>
          </div>

          {!showResult ? (
            <div className="space-y-6">
              {/* Question 1 */}
              <div className="bg-[rgba(17,24,39,0.5)] border border-[#1f2937] rounded-xl p-4">
                <label className="text-[#e5e7eb] text-sm font-semibold block mb-3">
                  1. Berapa kisaran frekuensi olahraga/aktivitas fisikmu dalam seminggu?
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Hampir Tidak Pernah', '1 - 2 Kali / Minggu', '3+ Kali / Minggu'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleAnswer('q1', opt)}
                      className={`py-3 px-4 rounded-lg border text-xs text-center transition-colors ${
                        answers.q1 === opt
                          ? 'bg-[#f72752] border-[#f72752] text-white'
                          : 'bg-[#1f2937] border-[#374151] text-[#d1d5db] hover:border-[#f72752]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2 */}
              <div className="bg-[rgba(17,24,39,0.5)] border border-[#1f2937] rounded-xl p-4">
                <label className="text-[#e5e7eb] text-sm font-semibold block mb-3">
                  2. Apakah kamu sering merasakan debaran dada cepat saat beristirahat?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['Ya, Lumayan Sering', 'Jarang / Tidak Pernah'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleAnswer('q2', opt)}
                      className={`py-3 px-4 rounded-lg border text-xs text-center transition-colors ${
                        answers.q2 === opt
                          ? 'bg-[#f72752] border-[#f72752] text-white'
                          : 'bg-[#1f2937] border-[#374151] text-[#d1d5db] hover:border-[#f72752]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 3 */}
              <div className="bg-[rgba(17,24,39,0.5)] border border-[#1f2937] rounded-xl p-4">
                <label className="text-[#e5e7eb] text-sm font-semibold block mb-3">
                  3. Bagaimana tingkat stres/beban kerja harianmu saat ini?
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Rendah / Santai', 'Sedang / Wajar', 'Tinggi / Intensif'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleAnswer('q3', opt)}
                      className={`py-3 px-4 rounded-lg border text-xs text-center transition-colors ${
                        answers.q3 === opt
                          ? 'bg-[#f72752] border-[#f72752] text-white'
                          : 'bg-[#1f2937] border-[#374151] text-[#d1d5db] hover:border-[#f72752]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={Object.keys(answers).length < 3}
                className="w-full bg-gradient-to-r from-[#ff2b56] to-[#e11d48] text-white text-sm font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Lihat Rekomendasi Kesehatan
              </button>
            </div>
          ) : (
            <div className="bg-[rgba(17,24,39,0.9)] border border-[rgba(255,43,86,0.4)] rounded-2xl p-6 flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[rgba(255,43,86,0.2)] flex items-center justify-center mb-4">
                <span className="text-[#ff2b56] text-2xl">{'\uE4FD'}</span>
              </div>
              <h3 className="text-white text-xl font-bold text-center mb-3">
                Skor Kesehatan: Perlu Perhatian Ekstra
              </h3>
              <p className="text-[#d1d5db] text-sm text-center max-w-md leading-[22.75px] mb-6">
                Terdeteksi beberapa faktor seperti tingkat stres tinggi atau debaran jantung yang perlu dipantau. Disarankan untuk rutin melakukan pengecekan EKG harian dan berkonsultasi jika keluhan berlanjut.<br />
                Hubungi No ini ( 1500-567 )
              </p>
              <button
                onClick={resetQuiz}
                className="flex items-center gap-1 text-[#ff2b56] text-xs font-semibold hover:underline"
              >
                <span>{'\uF2EA'}</span>
                <span>Ulangi Tes Penilaian</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
