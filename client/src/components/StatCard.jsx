export default function StatCard({ icon: Icon, label, value, helper }) {
  return (
    <div className="glass card-hover rounded-3xl p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-black">{value}</p>
          {helper && <p className="mt-2 text-xs text-slate-400">{helper}</p>}
        </div>
        <div className="rounded-2xl bg-white/10 p-3 text-blue-200">
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
