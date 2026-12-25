import { motion } from "motion/react";
import { FlipWords } from "./FlipWords";
import { whatsappUrl } from "../constants/contact";

const heroPhrases = [
  "intelligent products.",
  "grounded AI systems.",
  "agentic workflows.",
  "full-stack experiences.",
];

const HeroText = () => {
  return (
    <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-7xl items-center px-5 pb-16 pt-28 sm:px-10 lg:px-16 xl:ml-32 xl:mr-0 xl:w-3/5">
      <motion.div
        className="max-w-3xl text-center md:text-left"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium tracking-wide text-neutral-300 sm:text-sm">
          <span className="size-2 rounded-full bg-aqua shadow-[0_0_12px_#33c2cc]" />
          Software Engineer / GenAI & Full-Stack
        </div>
        <h1 className="mt-7 text-pretty text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-6xl xl:text-7xl">
          I build
          <br className="hidden sm:block" />
          <FlipWords
            className="w-full bg-gradient-to-r from-cyan-200 via-violet-300 to-fuchsia-300 bg-clip-text text-center text-transparent md:text-left"
            duration={3200}
            words={heroPhrases}
          />
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-neutral-300 sm:text-lg md:mx-0">
          From streamed AI assistants and agent workflows to secure web
          products, I turn complex systems into clear, reliable experiences.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
          <a
            href="#work"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#080a16] transition hover:-translate-y-0.5 hover:bg-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
          >
            Explore projects <span aria-hidden="true">&rarr;</span>
          </a>
          <a
            href="#resume"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
          >
            View resume
          </a>
          <a
            href="#why-hire-me"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/[0.06] px-6 py-3 font-semibold text-cyan-100 transition hover:-translate-y-0.5 hover:bg-cyan-300/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
          >
            Why hire me?
          </a>
        </div>
        <p className="mt-6 text-xs tracking-wide text-neutral-400 sm:text-sm">
          New Delhi, India <span className="mx-2 text-aqua">/</span> Open to
          opportunities across India and remote roles worldwide
        </p>
        <p className="mt-3 text-xs text-neutral-400 sm:text-sm">
          Prefer a quick chat?{" "}
          <a
            className="font-semibold text-emerald-300 underline decoration-emerald-300/40 underline-offset-4 transition hover:text-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
            href={whatsappUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            Connect with me on WhatsApp <span aria-hidden="true">&rarr;</span>
          </a>
        </p>
      </motion.div>
    </div>
  );
};

export default HeroText;
