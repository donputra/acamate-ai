import { readDb, writeDb } from '../utils/jsonDb.js';

export function getHistory(_req, res) {
  const db = readDb();
  res.json(db.history);
}

export function resetHistory(_req, res) {
  const db = readDb();
  db.history = [];
  writeDb(db);
  res.json({ ok: true, history: [] });
}
