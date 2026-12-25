import { motion } from "motion/react";
const ProjectDetails = ({
  title,
  description,
  subDescription,
  tags,
  links,
  closeModal,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeModal();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-details-title"
        className="relative my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-gradient-to-l from-midnight to-navy shadow-sm"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <button
          onClick={closeModal}
          aria-label="Close project details"
          className="absolute right-3 top-3 z-10 rounded-sm bg-midnight p-2 hover:bg-gray-500 sm:right-5 sm:top-5"
        >
          <img src="/assets/close.svg" className="h-6 w-6" alt="" />
        </button>
        <div className="p-5 pt-16 sm:p-8">
          <h2
            id="project-details-title"
            className="mb-2 pr-8 text-xl font-bold text-white sm:text-2xl"
          >
            {title}
          </h2>
          <p className="mb-3 font-normal text-neutral-400">{description}</p>
          {subDescription.map((subDesc) => (
            <p className="mb-3 font-normal text-neutral-400" key={subDesc}>
              {subDesc}
            </p>
          ))}
          <div className="mt-5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 px-3 py-1 text-sm text-sand"
              >
                {tag}
              </span>
            ))}
          </div>
          {links?.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-radial from-lavender to-royal px-4 py-2 font-medium text-white hover-animation"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;
