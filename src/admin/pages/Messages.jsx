import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function Messages() {
  const { authFetch }   = useAuth();
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState('all'); // all | unread | read

  const load = () => {
    authFetch('/contact')
      .then((r) => r.json())
      .then((data) => { setMessages(data); setLoading(false); });
  };

  useEffect(() => { load(); }, []);

  const markRead = async (id) => {
    await authFetch(`/contact/${id}/read`, { method: 'PATCH' });
    setMessages((prev) => prev.map((m) => m.id === id ? { ...m, read: true } : m));
    if (selected?.id === id) setSelected((prev) => ({ ...prev, read: true }));
  };

  const deleteMsg = async (id) => {
    if (!confirm('Delete this message?')) return;
    await authFetch(`/contact/${id}`, { method: 'DELETE' });
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  const openMessage = (msg) => {
    setSelected(msg);
    if (!msg.read) markRead(msg.id);
  };

  const filtered = messages.filter((m) => {
    if (filter === 'unread') return !m.read;
    if (filter === 'read')   return m.read;
    return true;
  });

  if (loading) return <Spinner />;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black text-white">Messages</h1>
          <p className="text-stone-500 text-sm mt-1">
            {messages.filter((m) => !m.read).length} unread · {messages.length} total
          </p>
        </div>
        {/* Filter tabs */}
        <div className="flex gap-1 p-1 bg-white/5 rounded-xl border border-white/5">
          {['all', 'unread', 'read'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-200 ${
                filter === f ? 'bg-brand-purple text-white shadow' : 'text-stone-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Message list */}
        <div className="lg:col-span-2 space-y-2">
          {filtered.length === 0 && (
            <p className="text-stone-500 text-sm text-center py-12">No messages here.</p>
          )}
          {filtered.map((msg) => (
            <button
              key={msg.id}
              onClick={() => openMessage(msg)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                selected?.id === msg.id
                  ? 'bg-brand-purple/10 border-brand-purple/30'
                  : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-purple/15 flex items-center justify-center text-brand-purple font-black text-sm shrink-0">
                  {msg.name[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-white truncate">{msg.name}</p>
                    {!msg.read && <span className="w-2 h-2 rounded-full bg-brand-purple shrink-0" />}
                  </div>
                  <p className="text-xs text-stone-400 truncate">{msg.subject}</p>
                </div>
                <p className="text-[10px] text-stone-600 shrink-0">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Message detail */}
        <div className="lg:col-span-3">
          {!selected ? (
            <div className="hidden lg:flex h-64 items-center justify-center rounded-2xl bg-white/[0.02] border border-white/5">
              <p className="text-stone-600 text-sm">Select a message to read</p>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
              {/* Mobile back button */}
              <button
                onClick={() => setSelected(null)}
                className="lg:hidden flex items-center gap-2 text-stone-400 hover:text-white text-sm font-semibold mb-4 transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M19 12H5M12 5l-7 7 7 7"/>
                </svg>
                Back to messages
              </button>
              {/* Detail header */}
              <div className="flex items-start justify-between gap-4 mb-6 pb-6 border-b border-white/5">
                <div>
                  <h2 className="text-xl font-black text-white mb-1">{selected.subject}</h2>
                  <p className="text-sm text-stone-400">
                    From <span className="text-white font-semibold">{selected.name}</span>
                    {' · '}
                    <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${selected.email}`} target="_blank" rel="noopener noreferrer" className="text-brand-purple hover:underline">
                      {selected.email}
                    </a>
                  </p>
                  <p className="text-xs text-stone-600 mt-1">
                    {new Date(selected.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${selected.email}&su=Re: ${encodeURIComponent(selected.subject)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-brand-purple/15 border border-brand-purple/20 text-brand-purple text-xs font-bold rounded-lg hover:bg-brand-purple hover:text-white transition-all duration-200"
                  >
                    Reply ↗
                  </a>
                  <button
                    onClick={() => deleteMsg(selected.id)}
                    className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold rounded-lg hover:bg-red-500 hover:text-white transition-all duration-200"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {/* Message body */}
              <p className="text-stone-300 text-sm leading-relaxed whitespace-pre-wrap">
                {selected.message}
              </p>

              {/* Status */}
              <div className="mt-6 pt-4 border-t border-white/5">
                <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${
                  selected.read
                    ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                    : 'bg-brand-purple/10 text-brand-purple border border-brand-purple/20'
                }`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  {selected.read ? 'Read' : 'Unread'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <div className="flex items-center justify-center h-64">
      <svg className="animate-spin w-8 h-8 text-brand-purple" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
    </div>
  );
}
