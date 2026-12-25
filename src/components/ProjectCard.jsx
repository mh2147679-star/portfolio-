export default function ProjectCard({ title, description, tags, gridSpan, color, link }) {
  return (
    <article className={`${gridSpan} ${color} rounded-3xl p-8 flex flex-col justify-end transition-all hover:scale-[1.01] group relative overflow-hidden`}>
      <div className="flex flex-wrap gap-2 mb-4">
       {/* ADD THE QUESTION MARK HERE: tags?.map */}
        {tags?.map(tag => (
          <span key={tag} className="px-2 py-0.5 bg-black/10 dark:bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider">
            {tag}
          </span>
        ))}
      </div>
      <h3 className="text-2xl font-black mb-2 leading-none">{title}</h3>
      <p className="text-sm opacity-80 mb-6 max-w-xs">{description}</p>
      <a href={link} className="text-xs font-bold uppercase tracking-widest group-hover:underline">
        View Project ↗
      </a>
    </article>
  );
}