import { useEffect, useState } from 'react';
import API from '../api';

const categories = ['Frontend', 'Backend', 'Tools'];

const categoryColors = {
  Frontend: 'text-brand-purple border-brand-purple/30 bg-brand-purple/10',
  Backend:  'text-green-500 border-green-500/30 bg-green-500/10',
  Tools:    'text-orange-500 border-orange-500/30 bg-orange-500/10',
};

const barColors = {
  Frontend: 'from-brand-purple to-brand-indigo',
  Backend:  'from-green-500 to-emerald-400',
  Tools:    'from-orange-500 to-amber-400',
};

export default function About() {
  const [skills,  setSkills]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/skills`)
      .then(r => r.json())
      .then(data => { setSkills(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section className="relative py-16 px-6 overflow-hidden section-bg">
      <div className="glow-blob w-[500px] h-[500px] bg-brand-indigo top-1/2 right-[-200px]" />

      <div className="relative z-10 max-w-7xl mx-auto" style={{width:'min(90%,1280px)',marginInline:'auto'}}>
        {/* Header */}
        <div className="mb-10">
          <div className="badge-available inline-flex items-center gap-2 px-4 py-2 rounded-full text-brand-purple text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-purple" />
            Technical Skills
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight t-primary">
            My <span className="gradient-text">Stack</span>
          </h2>
          <p className="t-secondary mt-4 max-w-xl text-sm">
            Technologies I use to build fast, modern, and scalable products.
          </p>
        </div>

        {/* Skills */}
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <svg className="animate-spin w-8 h-8 text-brand-purple" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
          </div>
        ) : (
          <div id="skills" className="scroll-mt-24 space-y-14">
            {categories.map(cat => (
              <div key={cat}>
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-widest mb-6 ${categoryColors[cat]}`}>
                  {cat}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {skills.filter(s => s.category === cat).map(skill => (
                    <div key={skill.id || skill.name} className="shimmer-border card group p-6 rounded-2xl hover:-translate-y-1">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-3xl">{skill.icon}</span>
                        <span className="text-xs font-black t-muted tabular-nums">{skill.level}%</span>
                      </div>
                      <h3 className="text-base font-black t-primary mb-3">{skill.name}</h3>
                      <div className="h-1.5 w-full rounded-full overflow-hidden" style={{background:'var(--border)'}}>
                        <div className={`h-full bg-gradient-to-r ${barColors[cat]} rounded-full`} style={{width:`${skill.level}%`}} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* About strip */}
        <div id="about" className="scroll-mt-24 card mt-20 p-8 md:p-12 rounded-3xl flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl font-black t-primary mb-4">About Me</h3>
            <p className="t-secondary leading-relaxed max-w-2xl text-sm">
              I'm a self-driven software developer passionate about building products that live at the intersection of
              <span className="t-primary font-semibold"> design and engineering</span>. I started with HTML/CSS and
              worked my way up to full-stack React applications. Currently expanding into backend development with
              Node.js and Express to deliver end-to-end solutions.
            </p>
          </div>
          <div className="flex flex-col gap-3 min-w-[200px]">
            {[
              {label:'Location', value:'🌍  Remote / Global'},
              {label:'Focus',    value:'⚛️  Full-Stack React'},
              {label:'Status',   value:'🟢  Open to work'},
            ].map(item => (
              <div key={item.label} className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest t-muted font-bold">{item.label}</span>
                <span className="text-sm t-primary font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
