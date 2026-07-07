import { Bot, Copy, UserRound } from 'lucide-react';
import AgentTrace from './AgentTrace.jsx';

function escapeHtml(value = '') {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('\"', '&quot;')
    .replaceAll("'", '&#039;');
}

function formatText(text = '') {
  return text.split('\n').map((line, index) => {
    const safeLine = escapeHtml(line);
    const html = safeLine
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/^- /, '• ');
    return <p key={`${line}-${index}`} className="min-h-[0.55rem]" dangerouslySetInnerHTML={{ __html: html || '&nbsp;' }} />;
  });
}

export default function ChatBubble({ message, onCopy }) {
  const isUser = message.role === 'user';
  return (
    <div className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500">
          <Bot className="h-5 w-5" />
        </div>
      )}
      <div className={`max-w-[86%] rounded-3xl px-4 py-3 shadow-lg md:max-w-[74%] ${isUser ? 'bg-blue-500 text-white' : 'border border-white/10 bg-slate-900/80 text-slate-100'}`}>
        <div className="markdown-lite space-y-1 whitespace-pre-wrap text-sm leading-6">
          {formatText(message.content)}
        </div>
        {!isUser && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              onClick={() => onCopy?.(message.content)}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200 transition hover:bg-white/20"
            >
              <Copy className="h-3.5 w-3.5" /> Copy jawaban
            </button>
          </div>
        )}
        {!isUser && <AgentTrace agent={message.agent} />}
      </div>
      {isUser && (
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/10">
          <UserRound className="h-5 w-5" />
        </div>
      )}
    </div>
  );
}
