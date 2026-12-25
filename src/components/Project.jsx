import { useState } from "react";
import ProjectDetails from "./ProjectDetails";

const accentClasses = {
  violet: "from-violet-500/25 via-fuchsia-500/10",
  cyan: "from-cyan-400/20 via-blue-500/10",
  amber: "from-amber-400/20 via-orange-500/10",
  emerald: "from-emerald-400/20 via-cyan-500/10",
};

const Project = ({
  id,
  title,
  description,
  subDescription,
  links,
  tags,
  category,
  accent,
  visual,
}) => {
  const [isHidden, setIsHidden] = useState(false);
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-white/[0.08] bg-white/[0.025] p-3 transition duration-300 hover:border-white/20 hover:bg-white/[0.045] sm:p-4">
      <div className="relative isolate h-44 overflow-hidden rounded-2xl border border-white/10 bg-[#080a16] p-5 sm:h-48 sm:p-6">
        <div
          className={`absolute inset-0 z-0 bg-gradient-to-br ${accentClasses[accent]} to-transparent`}
        />
        <div className="absolute -right-10 -top-16 z-0 size-52 rounded-full bg-white/[0.04] blur-3xl transition duration-500 group-hover:bg-white/[0.08]" />
        <div className="relative z-10 flex items-center justify-between gap-4">
          <span className="font-mono text-xs tracking-widest text-white/45">
            PROJECT / {String(id).padStart(2, "0")}
          </span>
          <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-white/70">
            {category}
          </span>
        </div>
        <div className="relative z-10 mt-5 grid max-w-[82%] gap-2">
          {visual.map((step, index) => (
            <div
              className={`flex items-center gap-3 rounded-lg border px-3 py-2 font-mono text-[10px] tracking-wide sm:text-xs ${
                index === 0
                  ? "border-white/15 bg-white/[0.08] text-white/90"
                  : "border-white/[0.06] bg-black/10 text-white/55"
              }`}
              key={step}
            >
              <span className="text-aqua">0{index + 1}</span>
              <span>{step}</span>
            </div>
          ))}
        </div>
        <div className="absolute bottom-5 right-5 grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-lg text-white/50 transition duration-300 group-hover:rotate-6 group-hover:scale-105 sm:bottom-6 sm:right-6">
          <span aria-hidden="true">&rarr;</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4 sm:pb-4">
        <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {title}
        </h3>
        <p className="mt-2 min-h-12 text-sm leading-6 text-neutral-400">
          {description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#080a16] transition hover:bg-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
            >
              {link.label}
              <span aria-hidden="true">&rarr;</span>
            </a>
          ))}
          <button
            onClick={() => setIsHidden(true)}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-neutral-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-aqua"
          >
            More details
            <img src="/assets/arrow-right.svg" className="w-4" alt="" />
          </button>
        </div>
      </div>
      {isHidden && (
        <ProjectDetails
          title={title}
          description={description}
          subDescription={subDescription}
          tags={tags}
          links={links}
          closeModal={() => setIsHidden(false)}
        />
      )}
    </article>
  );
};

export default Project;
