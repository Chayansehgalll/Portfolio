import { reviews } from "../constants";

const Testimonial = () => {
  return (
    <section id="achievements" className="c-space section-spacing">
      <div className="mb-8 max-w-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-aqua">
          A few numbers
        </p>
        <h2 className="text-heading">Impact, not just activity.</h2>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <article
            key={`${review.name}-${review.username}`}
            className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition duration-300 hover:border-white/20 hover:bg-white/[0.05] sm:p-6"
          >
            <div className="mb-7 flex items-center justify-between">
              <span className="font-mono text-xs tracking-widest text-neutral-500">
                0{index + 1} / IMPACT
              </span>
              <span className="size-2 rounded-full bg-aqua/70 transition group-hover:shadow-[0_0_12px_#33c2cc]" />
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {review.name}
            </h3>
            <p className="mt-3 min-h-12 text-sm leading-6 text-neutral-400">
              {review.body}
            </p>
            <p className="mt-5 border-t border-white/[0.08] pt-4 text-xs font-medium uppercase tracking-widest text-neutral-500">
              {review.username}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
