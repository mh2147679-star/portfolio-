// 1. THE PROJECTS ARRAY (The error says this is missing)
export const projects = [
  {
    id: 1,
    title: "Prop Trading Dashboard",
    description: "Real-time analytics for ITAfx metrics and risk management.",
    tags: ["React", "Tailwind v4", "Vite"],
    link: "#",
    gridSpan: "md:col-span-8 md:row-span-2", 
    color: "bg-brand-indigo text-white"
  },
  {
    id: 2,
    title: "Note Organizer",
    description: "Student productivity tool for exam preparation.",
    tags: ["JavaScript", "HTML"],
    link: "#",
    gridSpan: "md:col-span-4 md:row-span-1",
    color: "bg-white/5 border border-white/10 text-white"
  }
];

// 2. THE SKILLS ARRAY (Needed for your About/Specialties section)
export const skills = [
  { name: "React", icon: "⚛️", level: "Advanced", color: "text-blue-400" },
  { name: "JavaScript", icon: "JS", level: "Expert", color: "text-yellow-400" },
  { name: "Tailwind v4", icon: "🎨", level: "Advanced", color: "text-cyan-400" },
  { name: "HTML/CSS", icon: "🌐", level: "Expert", color: "text-orange-400" },
];