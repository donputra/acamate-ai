import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function Toast({ toast }) {
  if (!toast) return null;
  const Icon = toast.type === 'error' ? AlertCircle : CheckCircle2;
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 shadow-2xl backdrop-blur">
      <Icon className={`h-5 w-5 ${toast.type === 'error' ? 'text-rose-300' : 'text-emerald-300'}`} />
      <span className="text-sm font-semibold text-white">{toast.message}</span>
    </div>
  );
}
