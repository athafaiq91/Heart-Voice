import React from "react";
import { HeartPulse } from "lucide-react";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 dark:focus-visible:ring-rose-300 rounded";

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface pt-12 pb-8 px-4 sm:px-6 border-t border-line/40 mt-10 print:hidden">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 mb-3">
            <HeartPulse
              className="text-rose-700 dark:text-rose-300"
              size={22}
              aria-hidden="true"
            />
            <span className="text-lg font-bold text-ink">HeartVoice</span>
          </div>
          <p className="text-sm text-ink-muted mb-5 max-w-md leading-relaxed">
            Prototipe antarmuka pemantauan EKG dan penilaian risiko penyakit
            jantung koroner berbasis model klasifikasi Machine Learning.
          </p>
          <div className="bg-surface-alt border border-line/50 p-4 rounded-xl text-xs text-ink-muted max-w-lg leading-relaxed">
            <span className="font-semibold text-ink">Sanggahan Medis:</span>{" "}
            HeartVoice ditujukan untuk simulasi edukatif dan skrining awal.
            Hasil dari aplikasi ini bukan pengganti pemeriksaan klinis atau
            diagnosis dokter spesialis jantung.
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-3 text-sm text-ink">
            Navigasi &amp; Kontak
          </h2>
          <ul className="space-y-1 text-sm text-ink-muted">
            <li>
              <a
                href="#simulasi"
                className={`inline-flex items-center min-h-[44px] hover:text-ink transition ${FOCUS_RING}`}
              >
                Simulasi EKG
              </a>
            </li>
            <li>
              <a
                href="#kemampuan"
                className={`inline-flex items-center min-h-[44px] hover:text-ink transition ${FOCUS_RING}`}
              >
                Kemampuan Aplikasi
              </a>
            </li>
            <li>
              <a
                href="#alur"
                className={`inline-flex items-center min-h-[44px] hover:text-ink transition ${FOCUS_RING}`}
              >
                Alur Kerja
              </a>
            </li>
            <li>
              <a
                href="#cek-risiko"
                className={`inline-flex items-center min-h-[44px] hover:text-ink transition ${FOCUS_RING}`}
              >
                Penilaian Risiko
              </a>
            </li>
            <li>
              <a
                href="mailto:support@heartvoice.id"
                className={`inline-flex items-center min-h-[44px] font-medium text-rose-700 dark:text-rose-300 hover:underline ${FOCUS_RING}`}
              >
                support@heartvoice.id
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-5xl mx-auto border-t border-line/30 pt-6 text-xs text-ink-muted">
        <p>© 2026 HeartVoice. Prototipe edukatif pemantauan dan penilaian risiko jantung.</p>
      </div>
    </footer>
  );
};

export default Footer;
