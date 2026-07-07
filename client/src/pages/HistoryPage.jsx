import { useEffect, useState } from 'react';
import { Bot, UserRound } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { api } from '../utils/api.js';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    api.history().then(setHistory).catch(console.error);
  }, []);

  return (
    <div>
      <PageHeader
        badge="Memory"
        title="Riwayat Chat"
        description="Percakapan tersimpan di backend JSON database sederhana, sehingga demo terlihat seperti punya memory."
      />

      <section className="glass rounded-[2rem] p-5">
        {history.length === 0 ? (
          <EmptyState title="Riwayat masih kosong" description="Mulai chat dengan AcaMate AI, lalu percakapan akan muncul di sini." />
        ) : (
          <div className="space-y-3">
            {history.slice().reverse().map((item) => {
              const isUser = item.role === 'user';
              const Icon = isUser ? UserRound : Bot;
              return (
                <div key={item.id} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className={`grid h-10 w-10 place-items-center rounded-2xl ${isUser ? 'bg-blue-500/25' : 'bg-violet-500/25'}`}><Icon className="h-5 w-5" /></span>
                      <div>
                        <p className="font-black">{isUser ? 'User' : 'AcaMate AI'}</p>
                        <p className="text-xs text-slate-500">Intent: {item.intent || '-'}</p>
                      </div>
                    </div>
                    <span className="text-xs text-slate-500">{item.createdAt ? new Date(item.createdAt).toLocaleString('id-ID') : ''}</span>
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">{item.content}</p>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
