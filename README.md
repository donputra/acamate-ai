# AcaMate AI — Chatbot Asisten Akademik Mahasiswa Berbasis AI Agent

AcaMate AI adalah web app chatbot akademik modern untuk membantu mahasiswa belajar lebih terarah. Aplikasi ini memiliki dashboard, chatbot AI Agent, manajemen tugas, jadwal belajar, dan riwayat chat.

> Tagline: **Asisten akademik cerdas untuk membantu mahasiswa belajar lebih terarah.**

## Fitur Utama

- Dashboard akademik berisi sapaan, jumlah tugas aktif, jadwal belajar, progress, dan rekomendasi AI.
- Chatbot akademik dengan quick action:
  - Ringkas Materi
  - Buat Jadwal Belajar
  - Buat Latihan Soal
  - Cek Tugas
  - Tanya Materi
  - Rekomendasi Belajar
- Manajemen tugas: tambah, tandai selesai, hapus, prioritas, deadline, dan mata kuliah.
- Jadwal belajar: tambah jadwal, lihat daftar jadwal, dan minta saran AI.
- Riwayat chat tersimpan di database JSON sederhana.
- AI Agent sederhana dengan alur: Intent Detection → Planner → Tool Executor → Response Generator → Memory.
- Mode demo fallback jika API key belum diisi.
- UI modern semi-dark, responsif, animasi ringan, typing indicator, tombol copy jawaban, toast notification, dan reusable components.

## Tech Stack

- Frontend: React + Vite
- Styling: Tailwind CSS
- Backend: Node.js + Express
- Database sederhana: JSON file lokal pada `server/data/database.local.json`
- Icon: Lucide React
- Animasi: Framer Motion
- Opsional AI API: OpenAI Responses API melalui `.env`

## Struktur Folder

```text
acamate-ai/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── data/
│   ├── utils/
│   ├── server.js
│   └── package.json
├── package.json
├── README.md
├── .env.example
└── .gitignore
```

## Cara Instalasi

Pastikan Node.js sudah terpasang, disarankan versi 18.18 atau lebih baru.

```bash
cd acamate-ai
npm install
```

Salin file `.env.example` menjadi `.env` di root project:

```bash
cp .env.example .env
```

Isi `OPENAI_API_KEY` jika ingin memakai API AI asli. Jika dibiarkan kosong, aplikasi tetap berjalan memakai mode demo berbasis rule/template.

## Cara Menjalankan

Jalankan frontend dan backend sekaligus dari root folder:

```bash
npm run dev
```

Akses aplikasi:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:4000
Health:   http://localhost:4000/api/health
```

## Cara Menjalankan Terpisah

Terminal 1:

```bash
cd server
npm install
npm run dev
```

Terminal 2:

```bash
cd client
npm install
npm run dev
```

## Alur AI Agent

1. User mengetik pesan atau memilih quick action.
2. Backend menerima pesan melalui endpoint `POST /api/chat`.
3. Sistem menjalankan `detectIntent(message)` untuk menentukan kategori:
   - ringkasan
   - jadwal belajar
   - latihan soal
   - tanya materi
   - tugas
   - rekomendasi belajar
   - umum
4. `planner(intent, message)` menyusun langkah kerja agent.
5. Tool executor memilih fungsi yang sesuai:
   - `summarizeMaterial(text)`
   - `generateStudyPlan(message)`
   - `generateQuiz(message)`
   - `explainConcept(message)`
   - `analyzeTaskPriority(message, tasks)`
   - `giveStudyRecommendation(message)`
6. Response generator menyusun jawaban dalam bahasa Indonesia yang ramah dan terstruktur.
7. Memory menyimpan percakapan ke `server/data/database.local.json`.
8. Frontend menampilkan jawaban, agent trace, typing indicator, dan tombol copy.

## Endpoint Backend

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/health` | Cek status server |
| GET | `/api/dashboard` | Data ringkas dashboard |
| POST | `/api/chat` | Kirim pesan ke AI Agent |
| GET | `/api/history` | Ambil riwayat chat |
| DELETE | `/api/history` | Reset riwayat chat |
| GET | `/api/tasks` | Ambil daftar tugas |
| POST | `/api/tasks` | Tambah tugas |
| PATCH | `/api/tasks/:id` | Update tugas |
| DELETE | `/api/tasks/:id` | Hapus tugas |
| GET | `/api/schedules` | Ambil jadwal belajar |
| POST | `/api/schedules` | Tambah jadwal |
| DELETE | `/api/schedules/:id` | Hapus jadwal |

## Data Dummy

Project sudah berisi data dummy:

### Tugas

1. Makalah Sistem Informasi — deadline besok — prioritas tinggi
2. Presentasi Basis Data — deadline 3 hari lagi — prioritas sedang
3. Quiz Jaringan Komputer — deadline minggu depan — prioritas rendah

### Jadwal

1. Senin, 19.00 — Belajar Basis Data
2. Selasa, 20.00 — Review Sistem Informasi
3. Rabu, 19.30 — Latihan soal Jaringan Komputer

### Riwayat Chat

1. User bertanya tentang basis data
2. AI menjawab ringkasan materi
3. User meminta latihan soal

## Screenshot Placeholder

Tambahkan screenshot di folder `docs/` jika ingin dipakai saat presentasi:

```text
docs/dashboard.png
docs/chatbot.png
docs/tasks.png
docs/schedule.png
```

## Catatan Presentasi

AcaMate AI tidak hanya dibuat sebagai chatbot biasa. Pada setiap jawaban, aplikasi menampilkan jejak kerja agent, yaitu intent yang terdeteksi, planner, tool yang dipakai, dan provider jawaban. Ini membuat aplikasi terlihat seperti AI Agent yang memahami tujuan user dan memilih tindakan berikutnya.
