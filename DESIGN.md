# DESIGN.md - HeartVoice

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

## 1. Identitas Produk & Pengguna
- **Nama Produk**: HeartVoice (Simulasi Monitoring EKG & Penilaian Risiko Penyakit Jantung)
- **Lingkup Nyata Aplikasi**:
  1. Simulasi tampilan instrumen monitor EKG & BPM interaktif (mode demo dengan kontrol mulai/jeda dan skenario ritme).
  2. Formulir intake klinis 13 parameter berbasis dataset UCI Cleveland Heart Disease yang terhubung ke model Machine Learning (FastAPI + scikit-learn SVC) untuk menghasilkan skor probabilitas risiko, rekomendasi tindakan, panduan lanjutan, dan nomor kontak darurat di Indonesia.
- **Target Pengguna**: Mahasiswa/penilai akademik yang meninjau prototipe sistem skrining risiko jantung, serta pengguna umum yang mencoba simulasi edukatif non-diagnostik.

## 2. Palet Warna (Core + 1 Accent, Light & Dark Mode)
Menggunakan maksimal 2 warna inti + 1 aksen utama di atas latar netral:
- **Netral**:
  - Mode Gelap (default): kanvas `#0b0d10`, panel utama `#13161c`, kartu/input `#1b2028`, teks `#f8fafc` / `#cbd5e1` / `#94a3b8`, batas komponen interaktif `#64748b` (rasio >= 3.4:1 terhadap `#1b2028`).
  - Mode Terang: kanvas `#f8fafc`, panel utama `#ffffff`, kartu/input `#f1f5f9`, teks `#0f172a` / `#334155` / `#475569`, batas komponen interaktif `#64748b` (rasio >= 4.3:1 terhadap `#f1f5f9` dan `4.76:1` terhadap `#ffffff`).
- **Aksen Utama (Cardiology Crimson)**: `#be123c` (`rose-700`, hover `#9f1239`) untuk tombol aksi utama dan opsi terpilih (rasio putih di atas `#be123c` = `6.29:1`, memenuhi WCAG AA). Teks aksen memakai `#be123c` di mode terang dan `#fda4af` (`rose-300`) di mode gelap.
- **Warna Sinyal Kedua (ECG Cyan)**: `#0e7490` di mode terang dan `#22d3ee` di mode gelap, dipakai khusus untuk jejak gelombang EKG pada panel instrumen.
- **Warna Status Klinis (hanya pada hasil risiko)**: hijau (`#15803d` / `#22c55e`), kuning (`#a16207` / `#eab308`), dan merah (`#b91c1c` / `#f87171`) selalu dipasangkan dengan label teks dan ikon.

## 3. Tipografi
- **Font**: `Plus Jakarta Sans` (bobot 400, 500, 600, 700) karena huruf dan angkanya bersih terbaca pada antarmuka medis berbahasa Indonesia.
- **Angka Telemetri**: memakai `tabular-nums` pada BPM, HRV, timer simulasi, dan persentase risiko agar angka tidak bergeser saat diperbarui.
- **Tanpa dekorasi eyebrow uppercase**: judul section memakai sentence case / title case yang lugas tanpa label `tracking-widest` berulang.

## 4. Tata Letak & Ritme (RHYTHM 2)
Komposisi antar-section dibedakan sesuai fungsi kontennya, bukan grid kartu seragam:
1. **Header**: satu baris ringkas berisi merek, navigasi ke section nyata (dan menu drawer di mobile), tombol toggle tema terang/gelap, serta satu CTA menuju kuis klinis.
2. **Hero**: pengantar ringkas satu kolom rata kiri-tengah dengan satu penegasan bahwa ini adalah prototipe edukatif dan alat bantu penilaian risiko.
3. **Simulasi EKG (`#simulasi`)**: tata letak instrumen 2 panel asimetris (telemetri BPM kiri + grafik gelombang kanan) dengan kontrol Mulai/Jeda dan pemilih skenario ritme (Normal / Latihan Ringan).
4. **Kemampuan & Alur (`#fitur`, `#cara-kerja`)**: daftar bernomor terstruktur tentang apa yang benar-benar tersedia di aplikasi saat ini serta alur 3 langkah penggunaannya (simulasi, input 13 parameter klinis, dan tinjauan hasil risiko).
5. **Penilaian Risiko Klinis (`#cek-risiko`)**: formulir intake terkelompok (parameter numerik + pilihan klinis) dengan validasi rentang di klien, state loading/error/hasil yang jelas, meteran risiko SVG, rekomendasi, dan kontak darurat.
6. **Footer**: satu kolom informasi + disclaimer medis + satu kolom navigasi nyata & `mailto:`.

## 5. Radius, Elevasi, Ikon & Gerak (MOTION 1)
- **Radius**: `rounded-2xl` untuk kontainer utama, `rounded-xl` untuk sub-panel/input, `rounded-lg` untuk tombol dan kontrol.
- **Elevasi**: memisahkan lapisan permukaan dengan border tegas (bukan shadow besar di semua kartu atau glassmorphism berlapis).
- **Ikon**: `lucide-react` dipilih konsisten sebagai satu keluarga ikon garis bersih untuk seluruh antarmuka medis; ikon dekoratif di sebelah teks diberi `aria-hidden="true"`.
- **Gerak**: tidak ada `animate-pulse` berulang tanpa tujuan; animasi gelombang EKG berjalan hanya saat simulasi aktif, memiliki tombol Jeda, dan berhenti otomatis jika `prefers-reduced-motion: reduce` aktif.
