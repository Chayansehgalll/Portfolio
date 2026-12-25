import { resumeLink, resumeViewLink } from "../constants/index.js";

const Resume = () => {
  return (
    <section id="resume" className="c-space section-spacing">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#15142c] via-[#0b0d1b] to-[#080a14] p-6 sm:p-8 md:p-10">
        <div className="absolute -right-20 -top-24 size-72 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-aqua">
              One-page overview
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              GenAI Engineer Resume
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-300 sm:text-base">
              Experience across LLM applications, agent workflows, full-stack
              engineering, and production software.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["RAG", "LangGraph", "FastAPI", "React", "TypeScript"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-neutral-300"
                  >
                    {skill}
                  </span>
                ),
              )}
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={resumeViewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#080a16] transition hover:-translate-y-0.5 hover:bg-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
            >
              View on Drive
              <span className="ml-2" aria-hidden="true">
                &rarr;
              </span>
            </a>
            <a
              href={resumeLink}
              download="Chayan_Sehgal_GenAI_Engineer.pdf"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
            >
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
