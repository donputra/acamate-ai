import { Sparkles } from 'lucide-react';

export default function EmptyState({ title = 'Belum ada data', description = 'Mulai tambahkan data agar halaman ini terlihat hidup.' }) {
  return (
    <div className="grid place-items-center rounded-3xl border border-dashed border-white/15 bg-white/5 p-10 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-blue-500/30 to-violet-500/30">
        <Sparkles className="h-7 w-7 text-blue-100" />
      </div>
      <h3 className="text-lg font-black">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">{description}</p>
    </div>
  );
}
