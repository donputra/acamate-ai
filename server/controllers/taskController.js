import { readDb, writeDb, makeId } from '../utils/jsonDb.js';

export function getTasks(_req, res) {
  const db = readDb();
  res.json(db.tasks);
}

export function createTask(req, res) {
  const db = readDb();
  const { title, course, deadline, priority } = req.body;
  if (!title?.trim()) return res.status(400).json({ message: 'Nama tugas wajib diisi.' });

  const task = {
    id: makeId('task'),
    title: title.trim(),
    course: course?.trim() || 'Umum',
    deadline: deadline?.trim() || 'Belum ditentukan',
    priority: priority || 'Sedang',
    completed: false,
    createdAt: new Date().toISOString()
  };
  db.tasks.unshift(task);
  writeDb(db);
  res.status(201).json(task);
}

export function updateTask(req, res) {
  const db = readDb();
  const { id } = req.params;
  const index = db.tasks.findIndex((task) => task.id === id);
  if (index === -1) return res.status(404).json({ message: 'Tugas tidak ditemukan.' });
  db.tasks[index] = { ...db.tasks[index], ...req.body };
  writeDb(db);
  res.json(db.tasks[index]);
}

export function deleteTask(req, res) {
  const db = readDb();
  const { id } = req.params;
  db.tasks = db.tasks.filter((task) => task.id !== id);
  writeDb(db);
  res.json({ ok: true });
}
