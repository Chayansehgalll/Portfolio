import Project from "../components/Project";
import { myProjects } from "../constants";

const Projects = () => {
  return (
    <section id="work" className="c-space section-spacing">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-aqua">
            Selected work
          </p>
          <h2 className="text-heading">Built to solve real problems.</h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-neutral-400 sm:text-base">
          A mix of GenAI systems, agent workflows, and production-minded
          full-stack products.
        </p>
      </div>
      <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {myProjects.map((project) => (
          <Project key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
