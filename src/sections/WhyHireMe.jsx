const reasons = [
  {
    number: "01",
    title: "I build AI that stays grounded.",
    description:
      "Hands-on work with RAG, agent orchestration, tool calling, evaluation, and prompt guardrails.",
  },
  {
    number: "02",
    title: "I can ship across the stack.",
    description:
      "Production experience spans React and TypeScript interfaces, API integrations, and Python backends.",
  },
  {
    number: "03",
    title: "I focus on measurable outcomes.",
    description:
      "Improved page load time by 34%, built 25+ shared components, and delivered 12+ features.",
  },
];

const WhyHireMe = () => {
  return (
    <section id="why-hire-me" className="c-space section-spacing">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-aqua">
            Why hire me
          </p>
          <h2 className="text-heading max-w-3xl">
            AI depth, production habits, and a bias toward shipping.
          </h2>
        </div>
        <p className="text-sm leading-7 text-neutral-400 sm:text-base lg:col-span-5">
          I bring practical GenAI experience together with the full-stack
          foundation to take ideas from a working prototype to a useful product.
        </p>
      </div>

      <div className="mt-8 grid gap-3 md:grid-cols-3">
        {reasons.map((reason) => (
          <article
            className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6"
            key={reason.number}
          >
            <span className="font-mono text-xs tracking-widest text-aqua">
              {reason.number} / VALUE
            </span>
            <h3 className="mt-7 text-xl font-semibold text-white">
              {reason.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-neutral-400">
              {reason.description}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-5 rounded-2xl border border-cyan-300/15 bg-gradient-to-r from-cyan-400/[0.08] via-violet-400/[0.06] to-transparent p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-aqua">
            Open to opportunities
          </p>
          <p className="mt-2 text-sm text-neutral-300 sm:text-base">
            Across India and remotely worldwide.
          </p>
        </div>
        <a
          href="#contact"
          className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#080a16] transition hover:bg-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua sm:self-auto"
        >
          Let&apos;s talk <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  );
};

export default WhyHireMe;
