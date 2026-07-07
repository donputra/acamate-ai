import { useEffect, useState } from 'react';
import { BrainCircuit, Plus, Trash2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import Toast from '../components/Toast.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { api } from '../utils/api.js';
import { useToast } from '../hooks/useToast.js';

const initialForm = { day: 'Senin', time: '19.00', title: '', note: '' };

export default function SchedulePage() {
  const [schedules, setSchedules] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [suggestion, setSuggestion] = useState('');
  const { toast, showToast } = useToast();

  async function loadSchedules() {
    try {
      setSchedules(await api.schedules());
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  useEffect(() => { loadSchedules(); }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const schedule = await api.addSchedule(form);
      setSchedules((prev) => [schedule, ...prev]);
      setForm(initialForm);
      showToast('Jadwal belajar berhasil ditambahkan.');
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  async function removeSchedule(id) {
    try {
      await api.deleteSchedule(id);
      setSchedules((prev) => prev.filter((item) => item.id !== id));
      showToast('Jadwal berhasil dihapus.');
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  async function askSuggestion() {
    try {
      setSuggestion('AcaMate sedang membuat saran waktu belajar...');
      const reply = await api.chat('Saya ingin saran waktu belajar yang efektif berdasarkan jadwal kuliah dan tugas. Buatkan rekomendasi singkat.');
      setSuggestion(reply.content);
    } catch (error) {
      showToast(error.message, 'error');
      setSuggestion('Gunakan waktu belajar 19.00–21.00 untuk materi sulit, lalu 15–20 menit review sebelum tidur.');
    }
  }

  return (
    <div>
      <PageHeader
        badge="Study Planner"
        title="Jadwal Belajar"
        description="Susun jadwal belajar mingguan dan minta saran AI agar waktu belajar lebih realistis."
        action={
          <button onClick={askSuggestion} className="inline-flex items-center gap-2 rounded-2xl border border-blue-300/20 bg-blue-400/10 px-4 py-3 text-sm font-bold text-blue-100 hover:bg-blue-400/15">
            <BrainCircuit className="h-4 w-4" /> Minta saran AI
          </button>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[24rem_1fr]">
        <form onSubmit={handleSubmit} className="glass h-fit rounded-[2rem] p-5">
          <h2 className="text-xl font-black">Tambah Jadwal</h2>
          <div className="mt-5 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-300">Hari</span>
              <select value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm outline-none focus:border-blue-300/50">
                {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].map((day) => <option key={day}>{day}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-300">Jam</span>
              <input value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-300/50" placeholder="19.00" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-300">Kegiatan</span>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-300/50" placeholder="Belajar Basis Data" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-300">Catatan</span>
              <textarea value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="min-h-24 w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-300/50" placeholder="Fokus pada ERD dan relasi tabel" />
            </label>
          </div>
          <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-3 text-sm font-black">
            <Plus className="h-4 w-4" /> Tambah Jadwal
          </button>
        </form>

        <section className="space-y-5">
          {suggestion && (
            <div className="glass rounded-[2rem] p-5">
              <h2 className="mb-3 text-xl font-black">Saran Waktu Belajar dari AI</h2>
              <div className="whitespace-pre-wrap text-sm leading-7 text-slate-300">{suggestion}</div>
            </div>
          )}

          <div className="glass rounded-[2rem] p-5">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-black">Daftar Jadwal</h2>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-slate-300">{schedules.length} sesi</span>
            </div>
            {schedules.length === 0 ? (
              <EmptyState title="Belum ada jadwal" description="Tambahkan jadwal belajar agar kegiatanmu lebih terarah." />
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {schedules.map((item) => (
                  <div key={item.id} className="card-hover rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="flex gap-3">
                      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-violet-400/15 text-sm font-black text-violet-100">{item.time}</div>
                      <div className="min-w-0 flex-1">
                        <p className="font-black">{item.title}</p>
                        <p className="mt-1 text-xs text-slate-400">{item.day}</p>
                        <p className="mt-2 text-sm leading-6 text-slate-300">{item.note}</p>
                      </div>
                    </div>
                    <button onClick={() => removeSchedule(item.id)} className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-200 hover:bg-rose-500/20">
                      <Trash2 className="h-4 w-4" /> Hapus
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
      <Toast toast={toast} />
    </div>
  );
}
