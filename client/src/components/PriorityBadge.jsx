const colors = {
  Tinggi: 'bg-rose-500/15 text-rose-200 border-rose-400/30',
  Sedang: 'bg-amber-500/15 text-amber-200 border-amber-400/30',
  Rendah: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30'
};

export default function PriorityBadge({ priority }) {
  return <span className={`rounded-full border px-3 py-1 text-xs font-bold ${colors[priority] || colors.Sedang}`}>{priority}</span>;
}
