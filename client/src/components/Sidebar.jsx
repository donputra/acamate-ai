import { NavLink } from 'react-router-dom';
import { Bot, CalendarDays, History, LayoutDashboard, Menu, MessageSquareText, X, ListTodo } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/chat', label: 'Chatbot AI', icon: MessageSquareText },
  { to: '/tasks', label: 'Manajemen Tugas', icon: ListTodo },
  { to: '/schedule', label: 'Jadwal Belajar', icon: CalendarDays },
  { to: '/history', label: 'Riwayat Chat', icon: History }
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  const NavContent = () => (
    <div className="flex h-full flex-col">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 shadow-lg shadow-violet-900/40">
          <Bot className="h-7 w-7" />
        </div>
        <div>
          <p className="text-lg font-extrabold tracking-tight">AcaMate AI</p>
          <p className="text-xs text-slate-400">Academic AI Agent</p>
        </div>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-white text-slate-950 shadow-xl shadow-blue-950/20'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/20 to-blue-500/10 p-4">
        <p className="text-sm font-bold">Mode Demo Aman</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">
          Tanpa API key pun chatbot tetap berjalan memakai rule-based AI Agent.
        </p>
      </div>
    </div>
  );

  return (
    <>
      <button
        className="fixed left-4 top-4 z-40 rounded-2xl border border-white/10 bg-slate-950/80 p-3 shadow-xl lg:hidden"
        onClick={() => setOpen(true)}
        aria-label="Buka menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 p-5 lg:block">
        <div className="glass h-full rounded-[2rem] p-5">
          <NavContent />
        </div>
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="glass absolute inset-y-0 left-0 w-80 max-w-[86vw] p-5">
            <button className="absolute right-4 top-4 rounded-xl bg-white/10 p-2" onClick={() => setOpen(false)} aria-label="Tutup menu">
              <X className="h-5 w-5" />
            </button>
            <NavContent />
          </div>
        </div>
      )}
    </>
  );
}
