import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, '../data');
const dbPath = path.join(dataDir, 'database.local.json');
const seedPath = path.join(dataDir, 'seed.json');

export function ensureDatabase() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dbPath)) {
    const seed = fs.readFileSync(seedPath, 'utf-8');
    fs.writeFileSync(dbPath, seed, 'utf-8');
  }
}

export function readDb() {
  ensureDatabase();
  return JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
}

export function writeDb(data) {
  ensureDatabase();
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf-8');
  return data;
}

export function resetDb() {
  const seed = JSON.parse(fs.readFileSync(seedPath, 'utf-8'));
  writeDb(seed);
  return seed;
}

export function makeId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}
