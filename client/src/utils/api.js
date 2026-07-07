const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request gagal.' }));
    throw new Error(error.message || 'Request gagal.');
  }

  return response.json();
}

export const api = {
  health: () => request('/api/health'),
  dashboard: () => request('/api/dashboard'),
  history: () => request('/api/history'),
  resetHistory: () => request('/api/history', { method: 'DELETE' }),
  chat: (message) => request('/api/chat', { method: 'POST', body: JSON.stringify({ message }) }),
  tasks: () => request('/api/tasks'),
  addTask: (task) => request('/api/tasks', { method: 'POST', body: JSON.stringify(task) }),
  updateTask: (id, updates) => request(`/api/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),
  deleteTask: (id) => request(`/api/tasks/${id}`, { method: 'DELETE' }),
  schedules: () => request('/api/schedules'),
  addSchedule: (schedule) => request('/api/schedules', { method: 'POST', body: JSON.stringify(schedule) }),
  deleteSchedule: (id) => request(`/api/schedules/${id}`, { method: 'DELETE' })
};
