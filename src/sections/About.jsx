import { useEffect, useState } from 'react';

const API = 'http://localhost:5000/api';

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

export default function About() {
  const [skills, setSkills]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/skills`)
      .then((r) => r.json())
      .then((data) => { setSkills(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section className="relative py-28 px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="glow-blob w-[500px] h-[500px] bg-brand-indigo top-1/2 right-[-200px] opacity-8" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-purple" />
            Technical Skills
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
            My <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-stone-400 mt-4 max-w-xl text-lg">
            Technologies I use to build fast, modern, and scalable products — from pixel-perfect UIs to robust server-side logic.
          </p>
        </div>

        {/* Skills by category */}
        <div id="skills" className="scroll-mt-24">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <svg className="animate-spin w-8 h-8 text-brand-purple" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
          </div>
        ) : (
          <div className="space-y-14">
            {categories.map((cat) => (
              <div key={cat}>
                {/* Category label */}
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-widest mb-6 ${categoryColors[cat]}`}>
                  {cat}
                </div>

                {/* Skill cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {skills.filter((s) => s.category === cat).map((skill) => (
                    <div
                      key={skill.id || skill.name}
                      className="shimmer-border group p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-transparent hover:bg-white/[0.06] transition-all duration-500 hover:-translate-y-1"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-3xl">{skill.icon}</span>
                        <span className="text-xs font-black text-stone-500 tabular-nums">{skill.level}%</span>
                      </div>
                      <h3 className="text-base font-black text-white mb-3">{skill.name}</h3>

                      {/* Progress bar */}
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${barColors[cat]} rounded-full transition-all duration-1000`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        </div>

        {/* About me strip */}
        <div id="about" className="scroll-mt-24 mt-20 p-8 md:p-12 rounded-3xl bg-white/[0.03] border border-white/5 flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <h3 className="text-2xl md:text-3xl font-black mb-4">About Me</h3>
            <p className="text-stone-400 leading-relaxed max-w-2xl">
              I'm a self-driven software developer passionate about building products that live at the intersection of
              <span className="text-white font-semibold"> design and engineering</span>. I started with HTML/CSS and
              worked my way up to full-stack React applications. Currently expanding into backend development with
              Node.js and Express to deliver end-to-end solutions.
            </p>
          </div>
          <div className="flex flex-col gap-3 min-w-[200px]">
            {[
              { label: 'Location', value: '🌍  Remote / Global' },
              { label: 'Focus',    value: '⚛️  Full-Stack React' },
              { label: 'Status',   value: '🟢  Open to work' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">{item.label}</span>
                <span className="text-sm text-white font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
