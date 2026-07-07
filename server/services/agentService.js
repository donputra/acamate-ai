import { readDb, writeDb, makeId } from '../utils/jsonDb.js';
import { tryOpenAiResponse } from './openAiService.js';

export const SYSTEM_PROMPT = `Kamu adalah AcaMate AI, chatbot asisten akademik berbasis AI Agent untuk mahasiswa. Tugasmu adalah membantu mahasiswa memahami materi kuliah, merangkum materi, membuat jadwal belajar, menyusun prioritas tugas, membuat latihan soal, dan memberi rekomendasi strategi belajar. Jawablah dengan bahasa Indonesia yang ramah, jelas, terstruktur, dan mudah dipahami. Jangan hanya menjawab singkat, tetapi bantu user dengan langkah-langkah yang dapat dilakukan. Jika user meminta jadwal belajar, buatkan jadwal yang realistis. Jika user meminta latihan soal, berikan soal, pilihan jawaban, kunci jawaban, dan pembahasan singkat. Jika user bingung, bantu arahkan dengan pertanyaan lanjutan yang sederhana.`;

const intentLabels = {
  ringkasan: 'Ringkas Materi',
  jadwal_belajar: 'Buat Jadwal Belajar',
  latihan_soal: 'Buat Latihan Soal',
  tanya_materi: 'Tanya Materi',
  tugas: 'Cek Prioritas Tugas',
  rekomendasi_belajar: 'Rekomendasi Belajar',
  umum: 'Asisten Akademik Umum'
};

const keywordMap = [
  { intent: 'ringkasan', keywords: ['ringkas', 'rangkum', 'resume', 'simpulkan', 'poin penting', 'kata kunci'] },
  { intent: 'jadwal_belajar', keywords: ['jadwal', 'belajar', 'ujian', 'hari lagi', 'deadline belajar', 'rencana belajar'] },
  { intent: 'latihan_soal', keywords: ['soal', 'quiz', 'kuis', 'latihan', 'pilihan ganda', 'essay'] },
  { intent: 'tugas', keywords: ['tugas', 'deadline', 'prioritas', 'dikerjakan dulu', 'makalah', 'presentasi'] },
  { intent: 'rekomendasi_belajar', keywords: ['susah fokus', 'malas', 'strategi', 'cara belajar', 'metode belajar', 'pomodoro', 'active recall', 'spaced repetition'] },
  { intent: 'tanya_materi', keywords: ['jelaskan', 'apa itu', 'pengertian', 'contoh', 'materi', 'konsep', 'definisi'] }
];

export function detectIntent(message = '') {
  const lower = message.toLowerCase();
  const scores = keywordMap.map(({ intent, keywords }) => ({
    intent,
    score: keywords.reduce((total, keyword) => total + (lower.includes(keyword) ? 1 : 0), 0)
  }));
  const best = scores.sort((a, b) => b.score - a.score)[0];
  return best?.score > 0 ? best.intent : 'umum';
}

export function planner(intent, message) {
  const base = ['Memahami tujuan user', 'Mendeteksi intent pesan', 'Memilih tool akademik yang sesuai'];
  const plans = {
    ringkasan: [...base, 'Mengambil inti materi', 'Menyusun ringkasan, poin penting, kata kunci, dan kesimpulan'],
    jadwal_belajar: [...base, 'Menentukan target dan perkiraan deadline', 'Membagi sesi belajar realistis', 'Memberi tips eksekusi'],
    latihan_soal: [...base, 'Mengambil topik dan jumlah soal', 'Membuat soal, opsi, kunci, dan pembahasan'],
    tanya_materi: [...base, 'Mengidentifikasi konsep utama', 'Menjelaskan definisi, poin, contoh, dan kesimpulan'],
    tugas: [...base, 'Menganalisis deadline dan tingkat urgensi', 'Menyusun prioritas dan rencana pengerjaan'],
    rekomendasi_belajar: [...base, 'Mengidentifikasi masalah belajar', 'Memberi strategi praktis dan metode belajar'],
    umum: [...base, 'Memberi arahan fitur AcaMate AI yang paling relevan']
  };
  return plans[intent] || plans.umum;
}

function cleanTopic(text) {
  return text
    .replace(/buatkan|buat|tolong|jelaskan|apa itu|tentang|soal|latihan|pilihan ganda|ringkas|rangkum|materi|\d+/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim() || 'materi kuliah yang kamu pelajari';
}

function extractCount(text, fallback = 5) {
  const match = text.match(/\b(\d{1,2})\b/);
  const value = match ? Number(match[1]) : fallback;
  return Math.min(Math.max(value, 1), 10);
}

function extractDays(text, fallback = 3) {
  const match = text.match(/(\d{1,2})\s*(hari|minggu)/i);
  if (!match) return fallback;
  const number = Number(match[1]);
  return match[2].toLowerCase().includes('minggu') ? Math.min(number * 7, 14) : Math.min(number, 14);
}

export function summarizeMaterial(text) {
  const source = text.replace(/ringkas|rangkum|materi|berikut|:/gi, '').trim();
  const topic = cleanTopic(text);
  return `Baik, aku ringkas materi ini agar lebih mudah dipahami.\n\n**Ringkasan:**\n${source.length > 80 ? source.slice(0, 520) : `Materi tentang ${topic} membahas konsep utama, istilah penting, hubungan antarbagian, serta contoh penerapannya dalam konteks perkuliahan.`}\n\n**Poin penting:**\n1. Pahami definisi dasar sebelum masuk ke contoh.\n2. Catat istilah kunci dan hubungan antar konsep.\n3. Buat contoh sederhana agar materi lebih mudah diingat.\n4. Ulangi bagian yang masih membingungkan dengan latihan soal.\n\n**Kata kunci:** ${topic}, konsep dasar, contoh, penerapan, kesimpulan.\n\n**Kesimpulan:** Materi ini sebaiknya dipelajari dari konsep umum ke contoh praktik, lalu diperkuat dengan latihan singkat.`;
}

export function generateStudyPlan(message) {
  const days = extractDays(message, 3);
  const topic = cleanTopic(message).replace(/ujian|hari lagi|jadwal belajar/gi, '').trim() || 'materi ujian';
  const dayTemplates = Array.from({ length: days }, (_, index) => {
    const day = index + 1;
    if (day === 1) {
      return `**Hari ${day}: Fondasi materi**\n- Pelajari konsep dasar ${topic}.\n- Buat ringkasan 1 halaman.\n- Tandai bagian yang belum dipahami.`;
    }
    if (day === days) {
      return `**Hari ${day}: Review dan simulasi**\n- Review semua catatan.\n- Kerjakan latihan soal/simulasi quiz.\n- Fokus pada kesalahan yang sering muncul.`;
    }
    return `**Hari ${day}: Pendalaman dan latihan**\n- Pelajari subtopik lanjutan ${topic}.\n- Buat peta konsep atau tabel perbandingan.\n- Kerjakan minimal 5 soal latihan.`;
  }).join('\n\n');

  return `Siap, aku buatkan jadwal belajar ${days} hari yang realistis.\n\n${dayTemplates}\n\n**Saran eksekusi:**\n- Gunakan Pomodoro 25 menit belajar + 5 menit istirahat.\n- Mulai dari bagian yang paling sulit saat energi masih tinggi.\n- Akhiri setiap sesi dengan menulis 3 poin yang sudah dipahami.`;
}

export function generateQuiz(message) {
  const count = extractCount(message, 5);
  const topic = cleanTopic(message);
  const questions = Array.from({ length: count }, (_, index) => {
    const n = index + 1;
    return `**${n}. Dalam konteks ${topic}, tujuan utama memahami konsep dasar adalah ...**\nA. Menghafal istilah tanpa memahami makna\nB. Memudahkan analisis dan penerapan materi\nC. Menghindari latihan soal\nD. Mengganti seluruh catatan kuliah\n\n**Jawaban:** B\n**Pembahasan:** Memahami konsep dasar membantu mahasiswa menghubungkan teori dengan contoh, sehingga materi lebih mudah diterapkan.`;
  }).join('\n\n');

  return `Baik, berikut ${count} soal pilihan ganda tentang **${topic}**.\n\n${questions}\n\nSaran: kerjakan dulu tanpa melihat kunci, lalu cocokkan jawaban dan catat bagian yang masih salah.`;
}

export function explainConcept(message) {
  const topic = cleanTopic(message);
  return `Tentu, aku jelaskan **${topic}** dengan sederhana.\n\n**Definisi sederhana:**\n${topic} adalah konsep dalam perkuliahan yang perlu dipahami dari pengertian, fungsi, contoh, dan penerapannya.\n\n**Penjelasan poin-poin:**\n1. Mulai dari definisi agar kamu tahu makna dasarnya.\n2. Pahami fungsi atau tujuan konsep tersebut.\n3. Hubungkan dengan contoh nyata agar tidak hanya hafalan.\n4. Bandingkan dengan konsep lain yang mirip agar tidak tertukar.\n\n**Contoh:**\nJika topiknya adalah sistem informasi manajemen, contohnya adalah aplikasi kampus yang membantu mengelola data mahasiswa, jadwal kuliah, nilai, dan laporan akademik.\n\n**Kesimpulan:**\nKunci memahami ${topic} adalah mengetahui definisi, fungsi, contoh, dan cara penerapannya dalam situasi nyata.`;
}

export function analyzeTaskPriority(message, tasksFromDb = []) {
  const activeTasks = tasksFromDb.filter((task) => !task.completed);
  const list = activeTasks.length
    ? activeTasks.map((task, idx) => `${idx + 1}. ${task.title} — ${task.deadline} — prioritas ${task.priority}`).join('\n')
    : 'Belum ada tugas aktif di database. Aku akan menganalisis dari pesan yang kamu tulis.';

  return `Aku bantu cek prioritas tugasmu.\n\n**Data yang terbaca:**\n${list}\n\n**Analisis prioritas:**\n1. Kerjakan tugas dengan deadline paling dekat terlebih dahulu.\n2. Jika deadline sama, pilih tugas dengan bobot nilai/tingkat kesulitan paling tinggi.\n3. Pecah tugas besar menjadi bagian kecil agar tidak menumpuk.\n\n**Rencana pengerjaan:**\n- Hari ini: selesaikan bagian inti tugas yang paling mendesak.\n- Setelah itu: siapkan bahan untuk tugas berikutnya.\n- Sisakan waktu review minimal 30 menit sebelum dikumpulkan.\n\n**Saran AcaMate:** Jangan menunggu mood. Mulai dari langkah kecil, misalnya membuat kerangka atau daftar poin terlebih dahulu.`;
}

export function giveStudyRecommendation(message) {
  return `Aku paham, masalah fokus belajar sering dialami mahasiswa. Ini strategi yang bisa kamu coba.\n\n**Strategi utama:**\n1. Gunakan metode Pomodoro: 25 menit fokus, 5 menit istirahat.\n2. Pakai active recall: tutup catatan, lalu coba jelaskan ulang dengan kata sendiri.\n3. Gunakan spaced repetition: ulangi materi hari ini, besok, lalu 3 hari setelahnya.\n4. Jauhkan distraksi: matikan notifikasi dan siapkan target kecil sebelum mulai.\n\n**Rencana 30 menit:**\n- 5 menit: baca tujuan materi.\n- 20 menit: pelajari satu subtopik.\n- 5 menit: tulis ringkasan singkat.\n\n**Saran berikutnya:** Pilih satu materi paling penting dulu. Setelah selesai, baru lanjut ke materi berikutnya agar pikiran tidak terlalu penuh.`;
}

function fallbackResponse(intent, message, tasks) {
  const tools = {
    ringkasan: summarizeMaterial,
    jadwal_belajar: generateStudyPlan,
    latihan_soal: generateQuiz,
    tanya_materi: explainConcept,
    tugas: (msg) => analyzeTaskPriority(msg, tasks),
    rekomendasi_belajar: giveStudyRecommendation,
    umum: () => `Halo! Aku **AcaMate AI**. Aku bisa bantu kamu memahami materi, merangkum catatan, membuat jadwal belajar, menyusun prioritas tugas, dan membuat latihan soal.\n\nKamu bisa mulai dengan mengetik, misalnya:\n- “Jelaskan apa itu basis data”\n- “Ringkas materi tentang sistem informasi”\n- “Buatkan jadwal belajar 3 hari”\n- “Buatkan 5 soal tentang jaringan komputer”`
  };
  return (tools[intent] || tools.umum)(message);
}

export async function runAgent(message) {
  const db = readDb();
  const intent = detectIntent(message);
  const plan = planner(intent, message);

  let content = null;
  let provider = 'demo-agent';

  // Jika API key tersedia, backend mencoba meminta jawaban AI asli.
  // Jika gagal atau key kosong, sistem tetap aman memakai fallback rule/template.
  const aiResult = await tryOpenAiResponse({ message, intent, plan, tasks: db.tasks, systemPrompt: SYSTEM_PROMPT });
  if (aiResult?.content) {
    content = aiResult.content;
    provider = aiResult.provider;
  } else {
    content = fallbackResponse(intent, message, db.tasks);
  }

  const now = new Date().toISOString();
  const userEntry = { id: makeId('chat-user'), role: 'user', content: message, intent, createdAt: now };
  const assistantEntry = {
    id: makeId('chat-ai'),
    role: 'assistant',
    content,
    intent,
    agent: {
      intent,
      intentLabel: intentLabels[intent] || intentLabels.umum,
      plan,
      provider
    },
    createdAt: new Date().toISOString()
  };

  db.history.push(userEntry, assistantEntry);
  writeDb(db);

  return assistantEntry;
}
