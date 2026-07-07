import { useEffect, useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import PriorityBadge from '../components/PriorityBadge.jsx';
import Toast from '../components/Toast.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { api } from '../utils/api.js';
import { useToast } from '../hooks/useToast.js';

const initialForm = { title: '', course: '', deadline: '', priority: 'Sedang' };

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(initialForm);
  const { toast, showToast } = useToast();

  async function loadTasks() {
    try {
      setTasks(await api.tasks());
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  useEffect(() => { loadTasks(); }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const task = await api.addTask(form);
      setTasks((prev) => [task, ...prev]);
      setForm(initialForm);
      showToast('Tugas berhasil ditambahkan.');
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  async function toggleTask(task) {
    try {
      const updated = await api.updateTask(task.id, { completed: !task.completed });
      setTasks((prev) => prev.map((item) => (item.id === task.id ? updated : item)));
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  async function removeTask(id) {
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((item) => item.id !== id));
      showToast('Tugas berhasil dihapus.');
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  return (
    <div>
      <PageHeader
        badge="Task Manager"
        title="Manajemen Tugas"
        description="Tambah tugas, atur mata kuliah, deadline, prioritas, lalu tandai selesai saat sudah dikerjakan."
      />

      <div className="grid gap-6 xl:grid-cols-[24rem_1fr]">
        <form onSubmit={handleSubmit} className="glass h-fit rounded-[2rem] p-5">
          <h2 className="text-xl font-black">Tambah Tugas</h2>
          <div className="mt-5 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-300">Nama tugas</span>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-300/50" placeholder="Contoh: Makalah Sistem Informasi" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-300">Mata kuliah</span>
              <input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-300/50" placeholder="Contoh: Basis Data" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-300">Deadline</span>
              <input value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-300/50" placeholder="Contoh: Besok / 2026-07-10" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-300">Prioritas</span>
              <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm outline-none focus:border-blue-300/50">
                <option>Tinggi</option>
                <option>Sedang</option>
                <option>Rendah</option>
              </select>
            </label>
          </div>
          <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-3 text-sm font-black">
            <Plus className="h-4 w-4" /> Tambah Tugas
          </button>
        </form>

        <section className="glass rounded-[2rem] p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-black">Daftar Tugas</h2>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-slate-300">{tasks.filter((task) => !task.completed).length} aktif</span>
          </div>

          {tasks.length === 0 ? (
            <EmptyState title="Belum ada tugas" description="Tambahkan tugas pertama agar AcaMate bisa membantu menentukan prioritas." />
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {tasks.map((task) => (
                <div key={task.id} className={`card-hover rounded-3xl border border-white/10 p-4 ${task.completed ? 'bg-emerald-500/10' : 'bg-white/5'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={`font-black ${task.completed ? 'line-through text-slate-400' : ''}`}>{task.title}</p>
                      <p className="mt-1 text-xs text-slate-400">{task.course} • Deadline {task.deadline}</p>
                    </div>
                    <PriorityBadge priority={task.priority} />
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button onClick={() => toggleTask(task)} className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2 text-xs font-bold hover:bg-white/15">
                      <Check className="h-4 w-4" /> {task.completed ? 'Batal selesai' : 'Selesai'}
                    </button>
                    <button onClick={() => removeTask(task.id)} className="inline-flex items-center gap-2 rounded-2xl bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-200 hover:bg-rose-500/20">
                      <Trash2 className="h-4 w-4" /> Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      <Toast toast={toast} />
    </div>
  );
}
