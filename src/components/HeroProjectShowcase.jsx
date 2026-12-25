import { useState } from "react";
import { myProjects } from "../constants";

const projectLabels = ["AI assistant", "Multi-agent", "Workflow", "Rivanto"];

const HeroProjectShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = myProjects[activeIndex];
  const projectLink = project.links[0];

  return (
    <aside
      aria-label="Interactive project showcase"
      className="absolute right-[6%] top-1/2 z-20 hidden w-[23rem] -translate-y-1/2 rounded-3xl border border-white/10 bg-[#0b0d19]/90 p-5 shadow-2xl shadow-violet-950/30 backdrop-blur-xl xl:block"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-300">
            Project explorer
          </span>
        </div>
        <span className="font-mono text-[9px] text-neutral-500">
          PICK A BUILD
        </span>
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-aqua">
        {project.category}
      </p>
      <h2 className="mt-2 line-clamp-2 min-h-12 text-xl font-semibold leading-snug text-white">
        {project.title}
      </h2>
      <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-neutral-400">
        {project.description}
      </p>

      <div
        aria-label="Choose a featured project"
        className="mt-4 grid grid-cols-2 gap-2"
        role="group"
      >
        {projectLabels.map((label, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              aria-pressed={isActive}
              className={`min-h-10 rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
                isActive
                  ? "border-cyan-300/40 bg-cyan-300/10 text-cyan-100"
                  : "border-white/[0.08] bg-white/[0.025] text-neutral-400 hover:border-white/20 hover:text-white"
              }`}
              key={myProjects[index].id}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex min-h-7 flex-wrap gap-1.5">
        {project.tags.slice(0, 3).map((tag) => (
          <span
            className="rounded-full border border-white/[0.08] px-2.5 py-1 font-mono text-[9px] text-neutral-400"
            key={tag}
          >
            {tag}
          </span>
        ))}
      </div>

      <a
        className="mt-4 flex min-h-10 items-center justify-between border-t border-white/[0.08] pt-3 text-xs font-semibold text-white transition hover:text-cyan-200"
        href={projectLink.href}
        rel="noopener noreferrer"
        target="_blank"
      >
        <span>{projectLink.label}</span>
        <span aria-hidden="true" className="text-aqua">
          &rarr;
        </span>
      </a>
    </aside>
  );
};

export default HeroProjectShowcase;
