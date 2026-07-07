import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpenCheck, CalendarDays, CheckCircle2, History, MessageSquareText, Sparkles } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import StatCard from '../components/StatCard.jsx';
import PriorityBadge from '../components/PriorityBadge.jsx';
import { api } from '../utils/api.js';

export default function LandingDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.dashboard().then(setData).catch(console.error);
  }, []);

  return (
    <div>
      <section className="glass mb-6 overflow-hidden rounded-[2rem] p-6 md:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-bold text-violet-100">AI Agent untuk Mahasiswa</span>
            <h1 className="mt-5 text-4xl font-black tracking-tight md:text-6xl">AcaMate AI</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              Asisten akademik cerdas untuk membantu mahasiswa belajar lebih terarah.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/chat" className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-black text-slate-950 shadow-xl shadow-blue-950/30 transition hover:scale-[1.02]">
                Mulai Chat <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/tasks" className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15">
                Kelola Tugas
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, delay: 0.1 }} className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-500/20 to-violet-500/20 p-5">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-2xl bg-white/10 p-3"><Sparkles className="h-6 w-6 text-blue-100" /></div>
              <div>
                <p className="font-black">Rekomendasi AI</p>
                <p className="text-xs text-slate-400">berdasarkan tugas dan jadwal</p>
              </div>
            </div>
            <p className="text-sm leading-7 text-slate-200">{data?.recommendation || 'Memuat rekomendasi akademik...'}</p>
            <div className="mt-5"><ProgressBar value={data?.progress || 0} /></div>
          </motion.div>
        </div>
      </section>

      <PageHeader
        badge="Dashboard"
        title={data?.greeting || 'Halo, Mahasiswa Hebat 👋'}
        description="Pantau tugas, jadwal, progress belajar, dan rekomendasi singkat dari AcaMate AI."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={CheckCircle2} label="Tugas aktif" value={data?.activeTasks ?? '-'} helper="Tugas yang belum selesai" />
        <StatCard icon={CalendarDays} label="Jadwal hari ini" value={data?.todaySchedules?.length ?? '-'} helper="Sesi belajar terdekat" />
        <StatCard icon={History} label="Riwayat chat" value={data?.historyCount ?? '-'} helper="Percakapan tersimpan" />
        <StatCard icon={BookOpenCheck} label="Progress" value={`${data?.progress ?? 0}%`} helper="Berdasarkan tugas selesai" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="glass rounded-[2rem] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-black">Tugas Prioritas</h2>
            <Link to="/tasks" className="text-sm font-bold text-blue-200 hover:text-white">Lihat semua</Link>
          </div>
          <div className="space-y-3">
            {data?.tasks?.slice(0, 4).map((task) => (
              <div key={task.id} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-bold">{task.title}</p>
                    <p className="mt-1 text-xs text-slate-400">{task.course} • Deadline {task.deadline}</p>
                  </div>
                  <PriorityBadge priority={task.priority} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-[2rem] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-black">Jadwal Belajar</h2>
            <Link to="/schedule" className="text-sm font-bold text-blue-200 hover:text-white">Tambah jadwal</Link>
          </div>
          <div className="space-y-3">
            {data?.todaySchedules?.map((item) => (
              <div key={item.id} className="flex gap-3 rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-400/15 text-sm font-black text-blue-100">{item.time}</div>
                <div>
                  <p className="font-bold">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-400">{item.day} • {item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 glass rounded-[2rem] p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-black">Alur AI Agent</h2>
            <p className="mt-1 text-sm text-slate-400">Intent Detection → Planner → Tool Executor → Response Generator → Memory.</p>
          </div>
          <Link to="/chat" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-3 text-sm font-black shadow-lg shadow-violet-950/30">
            Buka Chatbot <MessageSquareText className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
