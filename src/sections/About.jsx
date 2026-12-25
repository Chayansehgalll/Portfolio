import { CopyEmailButton } from "../components/CopyEmailButton";

const focusAreas = [
  {
    number: "01",
    title: "Generative AI",
    description:
      "I build grounded assistants and agent workflows with retrieval, tool calling, and evaluation in mind.",
    skills: ["RAG", "LangGraph", "Multi-agent", "LLM evaluation"],
    accent: "text-violet-200",
  },
  {
    number: "02",
    title: "Reliable backends",
    description:
      "I connect models and products through dependable APIs, validation, fallbacks, and secure integrations.",
    skills: ["Python", "FastAPI", "REST APIs", "Docker"],
    accent: "text-cyan-200",
  },
  {
    number: "03",
    title: "Full-stack delivery",
    description:
      "I bring ideas through to polished interfaces, responsive workflows, and measurable production improvements.",
    skills: ["React", "TypeScript", "Next.js", "Performance"],
    accent: "text-emerald-200",
  },
];

const About = () => {
  return (
    <section className="c-space section-spacing" id="about">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-aqua">
            About / how I work
          </p>
          <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            AI-minded engineering, grounded in real products.
          </h2>
        </div>
        <p className="max-w-2xl text-sm leading-7 text-neutral-300 sm:text-base lg:col-span-5 lg:pb-1">
          I&apos;m a software engineer with 1+ year of experience shipping
          production features. I combine that full-stack foundation with
          hands-on GenAI work, building assistants and agent workflows that are
          useful, grounded, and ready to integrate into real products.
        </p>
      </div>

      <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {focusAreas.map((area) => (
          <article
            key={area.number}
            className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-colors hover:border-white/20 hover:bg-white/[0.045] sm:p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-widest text-neutral-500">
                {area.number} / FOCUS
              </span>
              <span className={`font-mono text-sm ${area.accent}`} aria-hidden="true">
                +
              </span>
            </div>
            <h3 className="mt-8 text-xl font-semibold text-white sm:text-2xl">
              {area.title}
            </h3>
            <p className="mt-3 min-h-14 text-sm leading-6 text-neutral-400">
              {area.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {area.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/[0.08] bg-black/10 px-3 py-1 text-xs text-neutral-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-300">
              Working toolkit
            </h3>
            <span className="font-mono text-xs text-neutral-500">
              BUILD / TEST / SHIP
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              "Python",
              "LangChain",
              "LangGraph",
              "Groq",
              "FastAPI",
              "ChromaDB",
              "React",
              "TypeScript",
              "Node.js",
              "Docker",
              "GitHub Actions",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-neutral-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-cyan-300/15 bg-gradient-to-br from-cyan-400/10 via-violet-400/[0.08] to-transparent p-5 sm:p-6 lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-aqua">
            Based in New Delhi, India
          </p>
          <h3 className="mt-4 text-xl font-semibold text-white">
            Open to opportunities across India and remote roles worldwide.
          </h3>
          <div className="mt-5">
            <CopyEmailButton />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
