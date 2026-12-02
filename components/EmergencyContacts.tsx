import React from "react";
import { Phone } from "lucide-react";

interface Contact {
  name: string;
  number: string;
  tel: string;
  note: string;
  urgent?: boolean;
}

const CONTACTS: Contact[] = [
  {
    name: "Darurat Medis (PSC 119)",
    number: "119",
    tel: "119",
    note: "Ambulans dan kegawatdaruratan medis, 24 jam. Bisa juga lewat tombol Darurat Medis di aplikasi SATUSEHAT Mobile.",
    urgent: true,
  },
  {
    name: "Nomor Darurat Nasional",
    number: "112",
    tel: "112",
    note: "Panggilan darurat umum, bebas pulsa.",
    urgent: true,
  },
  {
    name: "Halo Kemenkes",
    number: "1500-567",
    tel: "1500567",
    note: "Informasi dan pengaduan layanan kesehatan. WhatsApp: 0811-10-500-567.",
  },
  {
    name: "BPJS Kesehatan Care Center",
    number: "165",
    tel: "165",
    note: "Informasi kepesertaan JKN, prosedur rujukan, dan pengaduan, 24 jam.",
  },
];

const EmergencyContacts: React.FC = () => (
  <div className="space-y-4">
    <div>
      <h3 className="text-lg font-bold text-ink">
        Layanan yang bisa dihubungi
      </h3>
      <p className="text-sm text-ink-muted">
        Untuk kondisi gawat darurat, hubungi 119 atau 112 tanpa menunggu.
      </p>
    </div>

    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {CONTACTS.map((c) => (
        <li key={c.name}>
          <a
            href={`tel:${c.tel}`}
            className={`block h-full min-h-[44px] rounded-xl border p-4 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 dark:focus-visible:ring-rose-300 ${
              c.urgent
                ? "border-red-700/60 dark:border-red-400/60 bg-red-50/70 dark:bg-red-950/30 hover:bg-red-100/70 dark:hover:bg-red-950/50"
                : "border-line/60 bg-surface-alt hover:border-ink"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold text-ink">{c.name}</span>
              <span
                className={`inline-flex items-center gap-1.5 text-base font-bold tabular-nums ${
                  c.urgent
                    ? "text-red-700 dark:text-red-300"
                    : "text-rose-700 dark:text-rose-300"
                }`}
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {c.number}
              </span>
            </div>
            <p className="text-xs text-ink-muted mt-2 leading-relaxed">
              {c.note}
            </p>
          </a>
        </li>
      ))}
    </ul>

    <p className="text-xs text-ink-muted">
      Nomor berlaku di Indonesia. Hasil kuis ini bukan diagnosis dan tidak
      menggantikan pemeriksaan dokter.
    </p>
  </div>
);

export default EmergencyContacts;
