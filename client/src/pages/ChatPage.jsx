import { useEffect, useRef, useState } from 'react';
import { Send, Trash2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import ChatBubble from '../components/ChatBubble.jsx';
import TypingIndicator from '../components/TypingIndicator.jsx';
import Toast from '../components/Toast.jsx';
import { quickActions } from '../data/quickActions.js';
import { api } from '../utils/api.js';
import { useToast } from '../hooks/useToast.js';

const welcome = {
  id: 'welcome-message',
  role: 'assistant',
  content: 'Halo! Aku **AcaMate AI**. Aku bisa bantu kamu memahami materi, membuat jadwal belajar, menyusun tugas, dan menyiapkan latihan soal. Mau mulai dari mana hari ini?',
  agent: {
    intentLabel: 'Asisten Akademik Umum',
    provider: 'demo-agent',
    plan: ['Menyapa user', 'Menawarkan fitur utama', 'Menunggu tujuan belajar user']
  }
};

export default function ChatPage() {
  const [messages, setMessages] = useState([welcome]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const { toast, showToast } = useToast();

  useEffect(() => {
    api.history()
      .then((history) => setMessages(history.length ? history : [welcome]))
      .catch(() => setMessages([welcome]));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function handleSend(text = input) {
    const message = text.trim();
    if (!message || loading) return;

    const userMessage = { id: `local-${Date.now()}`, role: 'user', content: message };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const reply = await api.chat(message);
      setMessages((prev) => [...prev, reply]);
    } catch (error) {
      showToast(error.message, 'error');
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          content: 'Maaf, server belum aktif atau terjadi kesalahan. Pastikan backend berjalan dengan `npm run dev`.',
          agent: { intentLabel: 'Error Handler', provider: 'client', plan: ['Mendeteksi error', 'Memberi instruksi perbaikan'] }
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function handleReset() {
    try {
      await api.resetHistory();
      setMessages([welcome]);
      showToast('Chat berhasil direset.');
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  async function handleCopy(text) {
    await navigator.clipboard.writeText(text);
    showToast('Jawaban berhasil disalin.');
  }

  return (
    <div>
      <PageHeader
        badge="Chatbot Akademik"
        title="Ngobrol dengan AcaMate AI"
        description="Pilih quick action atau tulis pertanyaan sendiri. Agent akan mendeteksi intent, memilih tool, lalu menyimpan riwayat."
        action={
          <button onClick={handleReset} className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-bold hover:bg-white/15">
            <Trash2 className="h-4 w-4" /> Reset chat
          </button>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[1fr_18rem]">
        <section className="glass flex h-[72vh] min-h-[560px] flex-col rounded-[2rem] p-4">
          <div className="chat-scroll flex-1 space-y-5 overflow-y-auto pr-1 md:p-2">
            {messages.map((message) => <ChatBubble key={message.id} message={message} onCopy={handleCopy} />)}
            {loading && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>

          <form
            className="mt-4 rounded-3xl border border-white/10 bg-slate-950/60 p-3"
            onSubmit={(event) => {
              event.preventDefault();
              handleSend();
            }}
          >
            <div className="flex gap-3">
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Tulis pesan, misalnya: Buatkan 5 soal tentang basis data..."
                className="min-h-[52px] flex-1 resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-300/50"
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    handleSend();
                  }
                }}
              />
              <button disabled={loading} className="grid h-[52px] w-[52px] place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 font-black disabled:opacity-50" aria-label="Kirim pesan">
                <Send className="h-5 w-5" />
              </button>
            </div>
          </form>
        </section>

        <aside className="glass rounded-[2rem] p-4">
          <h2 className="text-lg font-black">Quick Action</h2>
          <p className="mt-1 text-xs leading-5 text-slate-400">Klik untuk mencoba fitur AI Agent.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button key={action.label} onClick={() => handleSend(action.prompt)} className="card-hover flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 text-left">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-blue-400/15 text-blue-100"><Icon className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-sm font-bold">{action.label}</span>
                    <span className="mt-0.5 block text-xs text-slate-500">Demo prompt siap pakai</span>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
      <Toast toast={toast} />
    </div>
  );
}
