import { readDb, writeDb, makeId } from '../utils/jsonDb.js';

export function getSchedules(_req, res) {
  const db = readDb();
  res.json(db.schedules);
}

export function createSchedule(req, res) {
  const db = readDb();
  const { day, time, title, note } = req.body;
  if (!title?.trim()) return res.status(400).json({ message: 'Judul jadwal wajib diisi.' });

  const schedule = {
    id: makeId('schedule'),
    day: day?.trim() || 'Hari bebas',
    time: time?.trim() || '19.00',
    title: title.trim(),
    note: note?.trim() || 'Belajar fokus sesuai target.',
    createdAt: new Date().toISOString()
  };
  db.schedules.unshift(schedule);
  writeDb(db);
  res.status(201).json(schedule);
}

export function deleteSchedule(req, res) {
  const db = readDb();
  const { id } = req.params;
  db.schedules = db.schedules.filter((schedule) => schedule.id !== id);
  writeDb(db);
  res.json({ ok: true });
}
