# Heart Voice

Heart Voice adalah aplikasi web skrining risiko kesehatan jantung berbasis React, TypeScript, dan Tailwind CSS yang terintegrasi dengan backend API Python (machine learning). Aplikasi ini membantu pengguna melakukan penilaian awal risiko jantung melalui kuis interaktif, melihat visualisasi tingkat risiko serta faktor pemicunya, memantau riwayat skrining, dan membaca rekomendasi kesehatan maupun saran tindak lanjut.

## Fitur Utama

### Skrining & Analisis Risiko
* **Kuis Penilaian Risiko (`Quiz.tsx`)**: Formulir interaktif bertahap untuk mengumpulkan data dan faktor risiko kesehatan jantung pengguna.
* **Risk Gauge (`RiskGauge.tsx`)**: Visualisasi skor atau tingkat risiko jantung agar mudah dipahami secara cepat.
* **Faktor Pemicu Risiko (`RiskDrivers.tsx`)**: Menampilkan faktor utama yang berkontribusi terhadap hasil penilaian risiko pengguna.
* **Demo EKG (`EKGDemo.tsx`)**: Komponen visualisasi simulasi gelombang elektrokardiogram (EKG) sebagai bagian dari antarmuka edukasi.

### Rekomendasi & Tindak Lanjut
* **Rekomendasi Kesehatan (`HealthRecommendations.tsx`)**: Saran gaya hidup dan pencegahan berdasarkan hasil skrining.
* **Saran Tindak Lanjut (`FollowUpAdvice.tsx`)**: Panduan langkah selanjutnya yang disarankan sesuai kategori risiko.
* **Kontak Darurat (`EmergencyContacts.tsx`)**: Informasi akses cepat untuk kondisi darurat jantung.
* **Riwayat Risiko (`RiskHistory.tsx`)**: Menyimpan dan menampilkan daftar hasil skrining sebelumnya agar pengguna dapat memantau perubahan dari waktu ke waktu.

### Backend & Machine Learning
* **API Prediksi (`backend/main.py` & `api/index.py`)**: Layanan backend Python yang memuat model machine learning (`model.joblib` & `model_params.json`) untuk memproses input kuis dan mengembalikan estimasi risiko.
* **Serverless Ready**: Tersedia entry point `api/index.py` dan konfigurasi `vercel.json` untuk deployment di Vercel.
* **Pengujian & Validasi**: Dilengkapi unit test frontend (`tests/quizUtils.test.ts`), skrip pengujian API (`backend/test_api.py`), serta `backend/selfcheck.py`.

## Teknologi yang Digunakan

### Frontend
* **React** dengan **TypeScript**
* **Vite** sebagai build tool dan dev server
* **Tailwind CSS** dan **PostCSS** untuk styling

### Backend & ML
* **Python**
* **Model Machine Learning** (`model.joblib` & `model_params.json`)
* **Vercel Serverless Functions** (`api/index.py`)

## Struktur Proyek

```text
heart-voice/
├── api/
│   └── index.py                     # Entry point API serverless untuk Vercel
├── backend/
│   ├── main.py                      # Logika utama backend & endpoint API
│   ├── model.joblib                 # File model machine learning terlatih
│   ├── model_params.json            # Parameter model
│   ├── requirements.txt             # Dependensi Python backend
│   ├── sample_request.json          # Contoh payload request API
│   ├── selfcheck.py                 # Skrip pengecekan kesehatan layanan
│   └── test_api.py                  # Skrip pengujian endpoint API
├── components/
│   ├── EKGDemo.tsx                  # Visualisasi demo EKG
│   ├── EmergencyContacts.tsx        # Daftar kontak darurat
│   ├── Features.tsx                 # Bagian daftar fitur
│   ├── FollowUpAdvice.tsx           # Saran tindak lanjut
│   ├── Footer.tsx                   # Footer aplikasi
│   ├── Header.tsx                   # Header & navigasi
│   ├── HealthRecommendations.tsx    # Rekomendasi kesehatan
│   ├── Hero.tsx                     # Bagian hero landing page
│   ├── Home.tsx                     # Halaman utama
│   ├── HowItWorks.tsx               # Penjelasan alur kerja aplikasi
│   ├── Quiz.tsx                     # Kuis skrining risiko jantung
│   ├── RiskDrivers.tsx              # Faktor pemicu risiko
│   ├── RiskGauge.tsx                # Visualisasi skor risiko
│   └── RiskHistory.tsx              # Riwayat hasil skrining
├── public/
│   └── favicon.svg                  # Ikon aplikasi
├── src/
│   ├── App.tsx                      # Komponen root aplikasi
│   ├── index.css                    # Stylesheet utama Tailwind
│   ├── main.tsx                     # Entry point React
│   └── quizUtils.ts                 # Utilitas logika kuis & kalkulasi
├── tests/
│   └── quizUtils.test.ts            # Unit test utilitas kuis
├── DESIGN.md                        # Dokumentasi panduan desain
├── index.html                       # Template HTML utama
├── package.json                     # Dependensi & skrip npm
├── requirements.txt                 # Dependensi Python (root/Vercel)
├── tailwind.config.js               # Konfigurasi Tailwind CSS
├── tsconfig.json                    # Konfigurasi TypeScript
├── vercel.json                      # Konfigurasi deployment & routing Vercel
└── vite.config.ts                   # Konfigurasi Vite
```

## Cara Menjalankan di Lokal

### Persyaratan
* **Node.js** (versi LTS direkomendasikan) dan **npm**
* **Python 3** dan **pip**

### 1. Menjalankan Frontend
1. Clone repositori ini:
   ```bash
   git clone https://github.com/athafaiq91/heart-voice.git
   cd heart-voice
   ```
2. Pasang dependensi Node.js:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```

### 2. Menjalankan Backend API
1. Masuk ke folder `backend` (atau gunakan virtual environment):
   ```bash
   pip install -r backend/requirements.txt
   ```
2. Jalankan pemeriksaan awal atau server API sesuai konfigurasi di `backend/main.py`:
   ```bash
   python backend/selfcheck.py
   ```
3. Untuk menguji endpoint API:
   ```bash
   python backend/test_api.py
   ```

## Catatan Medis
Heart Voice dibuat untuk tujuan edukasi, portofolio, dan skrining awal. Hasil dari aplikasi ini **bukan diagnosis medis resmi** dan tidak menggantikan konsultasi langsung dengan dokter atau tenaga kesehatan profesional.

## Lisensi
Proyek ini dibuat untuk keperluan pembelajaran dan portofolio.
