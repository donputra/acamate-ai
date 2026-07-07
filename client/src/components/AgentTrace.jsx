import { Cpu, Route, Wrench } from 'lucide-react';

export default function AgentTrace({ agent }) {
  if (!agent) return null;
  return (
    <div className="mt-3 rounded-2xl border border-violet-400/20 bg-violet-500/10 p-3 text-xs text-slate-300">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 font-bold text-violet-100">
          <Cpu className="h-3.5 w-3.5" /> Intent: {agent.intentLabel}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 font-bold text-blue-100">
          <Wrench className="h-3.5 w-3.5" /> Provider: {agent.provider}
        </span>
      </div>
      <div className="flex gap-2">
        <Route className="mt-0.5 h-4 w-4 shrink-0 text-violet-200" />
        <p className="leading-5">{agent.plan?.join(' → ')}</p>
      </div>
    </div>
  );
}
