export default function ProgressBar({ value = 0 }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-semibold text-slate-200">Progress belajar</span>
        <span className="font-bold text-blue-200">{value}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-800">
        <div className="h-full rounded-full bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 transition-all" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
