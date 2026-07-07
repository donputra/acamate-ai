import { readDb } from '../utils/jsonDb.js';

export function getDashboard(_req, res) {
  const db = readDb();
  const activeTasks = db.tasks.filter((task) => !task.completed);
  const completedTasks = db.tasks.length - activeTasks.length;
  const progress = db.tasks.length ? Math.round((completedTasks / db.tasks.length) * 100) : 0;

  res.json({
    greeting: 'Halo, Mahasiswa Hebat 👋',
    activeTasks: activeTasks.length,
    todaySchedules: db.schedules.slice(0, 3),
    progress,
    recommendation: activeTasks.length
      ? `Fokus dulu pada ${activeTasks[0].title} karena masih aktif dan perlu dituntaskan.`
      : 'Semua tugas sudah selesai. Gunakan waktu hari ini untuk review ringan.',
    tasks: db.tasks,
    schedules: db.schedules,
    historyCount: db.history.length
  });
}
