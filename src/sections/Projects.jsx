import { useEffect, useState } from 'react';
import API from '../api';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    fetch(`${API}/projects`)
      .then((r) => r.json())
      .then((data) => { setProjects(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section id="projects" className="relative py-28 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-center h-64">
          <svg className="animate-spin w-8 h-8 text-brand-purple" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
        </div>
      </section>
    );
  }
  return (
    <section id="projects" className="relative py-28 px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="glow-blob w-[500px] h-[500px] bg-brand-purple top-1/2 left-[-200px] opacity-8" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-purple" />
              Selected Work
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-end px-5 py-2.5 border border-white/10 rounded-full text-sm font-semibold text-stone-300 hover:text-white hover:border-brand-purple/40 transition-all duration-300"
          >
            View All on GitHub ↗
          </a>
        </div>

        {/* Grid */}
        {projects.length === 0 ? (
          <div className="text-center py-20 text-stone-500">
            <p className="text-lg font-semibold">No projects yet.</p>
            <p className="text-sm mt-1">Add projects from the admin dashboard.</p>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[320px] md:auto-rows-[280px]">
          {projects.map((project, i) => {
            // First project gets a wide span, rest are normal
            const span   = i === 0 ? 'md:col-span-2 md:row-span-2' : '';
            const accents = ['from-brand-purple/60', 'from-brand-indigo/60', 'from-pink-600/50', 'from-green-600/50'];
            const accent  = accents[i % accents.length];
            return (
            <div
              key={project.id}
              className={`group relative overflow-hidden rounded-3xl bg-stone-900 border border-white/5 hover:border-white/10 transition-all duration-700 cursor-pointer ${span}`}
            >
              {/* Background image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                onError={(e) => { e.target.style.display = 'none'; }}
              />

              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${accent} via-stone-950/40 to-stone-950/80`} />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 translate-y-0 md:translate-y-3 md:group-hover:translate-y-0 transition-all duration-500">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-brand-purple mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-lg md:text-xl font-black uppercase tracking-tight mb-3">
                  {project.title}
                </h3>
                <p className="text-sm text-stone-300 max-w-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 translate-y-0 md:translate-y-3 md:group-hover:translate-y-0 transition-all duration-500 delay-75 mb-5">
                  {project.description}
                </p>

                {/* Links */}
                <div className="flex gap-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 translate-y-0 md:translate-y-3 md:group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <a
                    href={project.liveLink}
                    className="px-4 py-2 bg-white text-black text-xs font-black rounded-full hover:bg-brand-purple hover:text-white transition-colors duration-300"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Live Demo ↗
                  </a>
                  <a
                    href={project.githubLink}
                    className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/10 text-white text-xs font-black rounded-full hover:bg-white/20 transition-colors duration-300"
                    onClick={(e) => e.stopPropagation()}
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
            );
          })}
        </div>
        )}

      </div>
    </section>
  );
}
