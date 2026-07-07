import { BookOpen, CalendarClock, ClipboardCheck, HelpCircle, ListTodo, Sparkles } from 'lucide-react';

export const quickActions = [
  {
    label: 'Ringkas Materi',
    icon: BookOpen,
    prompt: 'Ringkas materi tentang basis data berikut: basis data adalah kumpulan data yang saling berhubungan dan disimpan secara terstruktur.'
  },
  {
    label: 'Buat Jadwal Belajar',
    icon: CalendarClock,
    prompt: 'Buatkan jadwal belajar untuk ujian basis data 3 hari lagi.'
  },
  {
    label: 'Buat Latihan Soal',
    icon: ClipboardCheck,
    prompt: 'Buatkan 5 soal pilihan ganda tentang jaringan komputer.'
  },
  {
    label: 'Cek Tugas',
    icon: ListTodo,
    prompt: 'Tugas saya ada makalah besok dan presentasi minggu depan, mana yang harus dikerjakan dulu?'
  },
  {
    label: 'Tanya Materi',
    icon: HelpCircle,
    prompt: 'Jelaskan apa itu sistem informasi manajemen.'
  },
  {
    label: 'Rekomendasi Belajar',
    icon: Sparkles,
    prompt: 'Saya susah fokus belajar, harus bagaimana?'
  }
];
