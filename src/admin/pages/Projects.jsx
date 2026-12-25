import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';

const empty = {
  title: '', category: '', description: '',
  tags: '', image: '', liveLink: '', githubLink: '',
  featured: false, order: 0,
};

export default function Projects() {
  const { authFetch } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [modal, setModal]       = useState(null); // null | 'add' | 'edit'
  const [form, setForm]         = useState(empty);
  const [saving, setSaving]     = useState(false);
  const [editId, setEditId]     = useState(null);

  const load = () => {
    authFetch('/projects').then((r) => r.json()).then((data) => {
      setProjects(data);
      setLoading(false);
    });
  };

  useEffect(() => { load(); }, []);

  const openAdd  = () => { setForm(empty); setEditId(null); setModal('form'); };
  const openEdit = (p) => {
    setForm({ ...p, tags: p.tags.join(', ') });
    setEditId(p.id);
    setModal('form');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      tags:  form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      order: Number(form.order),
    };
    const url    = editId ? `/projects/${editId}` : '/projects';
    const method = editId ? 'PUT' : 'POST';
    await authFetch(url, { method, body: JSON.stringify(payload) });
    setSaving(false);
    setModal(null);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return;
    await authFetch(`/projects/${id}`, { method: 'DELETE' });
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  if (loading) return <Spinner />;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black text-white">Projects</h1>
          <p className="text-stone-500 text-sm mt-1">{projects.length} projects in portfolio</p>
        </div>
        <button
          onClick={openAdd}
          className="px-5 py-2.5 bg-gradient-to-r from-brand-purple to-brand-indigo text-white text-sm font-bold rounded-xl shadow-lg shadow-brand-purple/25 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          + Add Project
        </button>
      </div>

      {/* Grid */}
      {projects.length === 0 ? (
        <div className="text-center py-20 text-stone-500">
          <p className="text-lg font-semibold mb-2">No projects yet</p>
          <p className="text-sm">Click "Add Project" to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <div key={p.id} className="rounded-2xl bg-white/[0.03] border border-white/5 overflow-hidden hover:border-white/10 transition-all duration-200 group">
              {/* Image */}
              <div className="h-40 bg-stone-900 relative overflow-hidden">
                {p.image ? (
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-700">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-12 h-12">
                      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                    </svg>
                  </div>
                )}
                {p.featured && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 bg-brand-purple text-white text-[10px] font-black uppercase tracking-widest rounded-full">
                    Featured
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="text-[10px] text-brand-purple font-bold uppercase tracking-widest mb-1">{p.category}</p>
                <h3 className="text-base font-black text-white mb-1">{p.title}</h3>
                <p className="text-xs text-stone-500 line-clamp-2 mb-3">{p.description}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 bg-white/5 border border-white/5 rounded-full text-[10px] text-stone-400 font-semibold">{t}</span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(p)}
                    className="flex-1 py-2 bg-white/5 border border-white/10 text-white text-xs font-bold rounded-lg hover:bg-brand-purple/15 hover:border-brand-purple/30 transition-all duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="flex-1 py-2 bg-white/5 border border-white/10 text-red-400 text-xs font-bold rounded-lg hover:bg-red-500/10 hover:border-red-500/20 transition-all duration-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modal === 'form' && (
        <Modal title={editId ? 'Edit Project' : 'Add Project'} onClose={() => setModal(null)}>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Title"    value={form.title}    onChange={(v) => setForm({ ...form, title: v })}    required />
              <Field label="Category" value={form.category} onChange={(v) => setForm({ ...form, category: v })} required />
            </div>
            <Field label="Description" value={form.description} onChange={(v) => setForm({ ...form, description: v })} textarea required />
            <Field label="Tags (comma separated)" value={form.tags} onChange={(v) => setForm({ ...form, tags: v })} placeholder="React, Node.js, Tailwind" />
            <Field label="Image URL" value={form.image}      onChange={(v) => setForm({ ...form, image: v })}      placeholder="https://... or /public/image.jpg" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Live Link"   value={form.liveLink}   onChange={(v) => setForm({ ...form, liveLink: v })}   placeholder="https://..." />
              <Field label="GitHub Link" value={form.githubLink} onChange={(v) => setForm({ ...form, githubLink: v })} placeholder="https://github.com/..." />
            </div>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-sm text-stone-300 font-semibold">Featured</span>
              </label>
              <div className="flex items-center gap-2">
                <label className="text-xs text-stone-500 uppercase tracking-widest font-bold">Order</label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: e.target.value })}
                  className="w-16 px-2 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm text-center focus:outline-none focus:border-brand-purple/50"
                />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setModal(null)}
                className="flex-1 py-3 border border-white/10 text-stone-400 text-sm font-bold rounded-xl hover:bg-white/5 transition-all duration-200">
                Cancel
              </button>
              <button type="submit" disabled={saving}
                className="flex-1 py-3 bg-gradient-to-r from-brand-purple to-brand-indigo text-white text-sm font-bold rounded-xl shadow-lg shadow-brand-purple/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-60">
                {saving ? 'Saving...' : editId ? 'Save Changes' : 'Add Project'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

function Field({ label, value, onChange, textarea, required, placeholder }) {
  const cls = "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-stone-600 text-sm focus:outline-none focus:border-brand-purple/50 focus:bg-white/[0.07] transition-all duration-300";
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">{label}</label>
      {textarea ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} required={required} placeholder={placeholder} rows={3} className={`${cls} resize-none`} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} required={required} placeholder={placeholder} className={cls} />
      )}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-[#0f0f1a] border border-white/10 rounded-3xl p-6 max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black text-white">{title}</h2>
          <button onClick={onClose} className="text-stone-400 hover:text-white transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        {children}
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
