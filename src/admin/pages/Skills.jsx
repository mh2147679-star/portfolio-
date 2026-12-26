import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';

const empty = { name: '', icon: '', level: 80, category: 'Frontend', order: 0 };
const categories = ['Frontend', 'Backend', 'Tools'];
const categoryColors = {
  Frontend: 'text-brand-purple border-brand-purple/30 bg-brand-purple/10',
  Backend:  'text-green-400 border-green-400/30 bg-green-400/10',
  Tools:    'text-orange-400 border-orange-400/30 bg-orange-400/10',
};
const barColors = {
  Frontend: 'from-brand-purple to-brand-indigo',
  Backend:  'from-green-500 to-emerald-400',
  Tools:    'from-orange-500 to-amber-400',
};

export default function Skills() {
  const { authFetch } = useAuth();
  const [skills, setSkills]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal]     = useState(false);
  const [form, setForm]       = useState(empty);
  const [editId, setEditId]   = useState(null);
  const [saving, setSaving]   = useState(false);

  const load = () => {
    authFetch('/skills').then((r) => r.json()).then((data) => {
      setSkills(data);
      setLoading(false);
    });
  };

  useEffect(() => { load(); }, []);

  const openAdd  = () => { setForm(empty); setEditId(null); setModal(true); };
  const openEdit = (s) => { setForm({ ...s }); setEditId(s.id); setModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, level: Number(form.level), order: Number(form.order) };
    const url    = editId ? `/skills/${editId}` : '/skills';
    const method = editId ? 'PUT' : 'POST';
    await authFetch(url, { method, body: JSON.stringify(payload) });
    setSaving(false);
    setModal(false);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this skill?')) return;
    await authFetch(`/skills/${id}`, { method: 'DELETE' });
    setSkills((prev) => prev.filter((s) => s.id !== id));
  };

  if (loading) return <Spinner />;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-white">Skills</h1>
          <p className="text-stone-500 text-xs mt-1">{skills.length} skills in your stack</p>
        </div>
        <button
          onClick={openAdd}
          className="px-5 py-2.5 bg-gradient-to-r from-brand-purple to-brand-indigo text-white text-sm font-bold rounded-xl shadow-lg shadow-brand-purple/25 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          + Add Skill
        </button>
      </div>

      {/* Skills by category */}
      {categories.map((cat) => {
        const catSkills = skills.filter((s) => s.category === cat);
        if (catSkills.length === 0) return null;
        return (
          <div key={cat} className="mb-10">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-widest mb-4 ${categoryColors[cat]}`}>
              {cat}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {catSkills.map((skill) => (
                <div key={skill.id} className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all duration-200 group">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{skill.icon}</span>
                      <div>
                        <p className="text-sm font-black text-white">{skill.name}</p>
                        <p className="text-xs text-stone-500">{skill.level}%</p>
                      </div>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button onClick={() => openEdit(skill)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-brand-purple/20 text-stone-400 hover:text-brand-purple transition-all duration-200">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                      </button>
                      <button onClick={() => handleDelete(skill.id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-stone-400 hover:text-red-400 transition-all duration-200">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                          <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${barColors[cat]} rounded-full`} style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {skills.length === 0 && (
        <div className="text-center py-20 text-stone-500">
          <p className="text-lg font-semibold mb-2">No skills yet</p>
          <p className="text-sm">Click "Add Skill" to get started.</p>
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setModal(false)} />
          <div className="relative w-full max-w-md bg-[#0f0f1a] border border-white/10 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black text-white">{editId ? 'Edit Skill' : 'Add Skill'}</h2>
              <button onClick={() => setModal(false)} className="text-stone-400 hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="React"
                    className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-brand-purple/50 transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Icon (emoji)</label>
                  <input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} required placeholder="⚛️"
                    className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-brand-purple/50 transition-all" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Level: {form.level}%</label>
                <input type="range" min="0" max="100" value={form.level}
                  onChange={(e) => setForm({ ...form, level: e.target.value })}
                  className="w-full accent-purple-500" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-brand-purple/50 transition-all">
                  {categories.map((c) => <option key={c} value={c} className="bg-[#0f0f1a]">{c}</option>)}
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModal(false)}
                  className="flex-1 py-3 border border-white/10 text-stone-400 text-sm font-bold rounded-xl hover:bg-white/5 transition-all duration-200">
                  Cancel
                </button>
                <button type="submit" disabled={saving}
                  className="flex-1 py-3 bg-gradient-to-r from-brand-purple to-brand-indigo text-white text-sm font-bold rounded-xl shadow-lg shadow-brand-purple/20 hover:scale-[1.02] transition-all duration-200 disabled:opacity-60">
                  {saving ? 'Saving...' : editId ? 'Save Changes' : 'Add Skill'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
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
