import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { authFetch, admin } = useAuth();
  const [stats, setStats] = useState({ messages: 0, unread: 0, projects: 0, skills: 0 });
  const [recentMessages, setRecentMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      authFetch('/contact').then((r) => r.json()),
      authFetch('/projects').then((r) => r.json()),
      authFetch('/skills').then((r) => r.json()),
    ]).then(([messages, projects, skills]) => {
      setStats({
        messages: messages.length,
        unread:   messages.filter((m) => !m.read).length,
        projects: projects.length,
        skills:   skills.length,
      });
      setRecentMessages(messages.slice(0, 5));
      setLoading(false);
    });
  }, []);

  const statCards = [
    {
      label: 'Total Messages',
      value: stats.messages,
      sub: `${stats.unread} unread`,
      color: 'from-brand-purple to-brand-indigo',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
          <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/>
        </svg>
      ),
      href: '/admin/messages',
    },
    {
      label: 'Projects',
      value: stats.projects,
      sub: 'in portfolio',
      color: 'from-blue-500 to-cyan-400',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
          <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
        </svg>
      ),
      href: '/admin/projects',
    },
    {
      label: 'Skills',
      value: stats.skills,
      sub: 'in stack',
      color: 'from-orange-500 to-amber-400',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ),
      href: '/admin/skills',
    },
    {
      label: 'Unread',
      value: stats.unread,
      sub: 'need attention',
      color: stats.unread > 0 ? 'from-red-500 to-pink-500' : 'from-green-500 to-emerald-400',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
      ),
      href: '/admin/messages',
    },
  ];

  if (loading) return <Spinner />;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-white">
          Welcome back, <span className="gradient-text">{admin?.email?.split('@')[0]}</span> 👋
        </h1>
        <p className="text-stone-500 mt-1 text-xs">Here's what's happening with your portfolio.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <Link
            key={card.label}
            to={card.href}
            className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/10 hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
              {card.icon}
            </div>
            <p className="text-3xl font-black text-white">{card.value}</p>
            <p className="text-sm font-semibold text-stone-300 mt-0.5">{card.label}</p>
            <p className="text-xs text-stone-500 mt-1">{card.sub}</p>
          </Link>
        ))}
      </div>

      {/* Recent messages */}
      <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-black text-white">Recent Messages</h2>
          <Link to="/admin/messages" className="text-xs text-brand-purple hover:text-white font-semibold transition-colors">
            View all →
          </Link>
        </div>

        {recentMessages.length === 0 ? (
          <p className="text-stone-500 text-sm text-center py-8">No messages yet.</p>
        ) : (
          <div className="space-y-3">
            {recentMessages.map((msg) => (
              <Link
                key={msg.id}
                to="/admin/messages"
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors duration-200 group"
              >
                <div className="w-9 h-9 rounded-full bg-brand-purple/15 flex items-center justify-center text-brand-purple font-black text-sm shrink-0">
                  {msg.name[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-white truncate">{msg.name}</p>
                    {!msg.read && (
                      <span className="w-2 h-2 rounded-full bg-brand-purple shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-stone-400 truncate">{msg.subject}</p>
                </div>
                <p className="text-[10px] text-stone-600 shrink-0">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </p>
              </Link>
            ))}
          </div>
        )}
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
