import { useState } from "react";
import { motion } from "motion/react";

function Navigation({ onNavigate }) {
  const handleClick = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    if (onNavigate) {
      onNavigate();
    }
  };
  return (
    <ul className="nav-ul">
      <li className="nav-li">
        <a
          className="nav-link"
          href="#home"
          onClick={(e) => handleClick(e, "home")}
        >
          Home
        </a>
      </li>
      <li className="nav-li">
        <a
          className="nav-link"
          href="#about"
          onClick={(e) => handleClick(e, "about")}
        >
          About
        </a>
      </li>
      <li className="nav-li">
        <a
          className="nav-link"
          href="#work"
          onClick={(e) => handleClick(e, "work")}
        >
          Projects
        </a>
      </li>
      <li className="nav-li">
        <a
          className="nav-link"
          href="#experience"
          onClick={(e) => handleClick(e, "experience")}
        >
          Experience
        </a>
      </li>
       <li className="nav-li">
        <a
          className="nav-link"
          href="#resume"
          onClick={(e) => handleClick(e, "resume")}
        >
          Resume
        </a>
      </li>
      <li className="nav-li">
        <a
          className="nav-link"
          href="#achievements"
          onClick={(e) => handleClick(e, "achievements")}
        >
          Highlights
        </a>
      </li>
      <li className="nav-li">
        <a
          className="nav-link"
          href="#contact"
          onClick={(e) => handleClick(e, "contact")}
        >
          Contact
        </a>
      </li>
    </ul>
  );
}
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleCloseMenu = () => setIsOpen(false);
  return (
    <div className="fixed inset-x-0 top-0 z-40 w-full border-b border-white/[0.06] bg-[#050610]/75 backdrop-blur-xl">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-3 sm:py-3">
          <a
            href="/"
            className="flex items-center gap-3 text-sm font-semibold tracking-tight text-white transition-colors sm:text-base"
          >
            <span className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.05] font-mono text-xs text-aqua">
              CS
            </span>
            Chayan Sehgal
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="flex cursor-pointer rounded-lg border border-white/10 bg-white/[0.04] p-2 text-neutral-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-aqua sm:hidden"
          >
            <img
              src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
              className="size-5"
              alt="toggle"
            />
          </button>
          <nav className="hidden sm:flex">
            <Navigation />
          </nav>
        </div>
      </div>
      {isOpen && (
        <motion.div
          className="block overflow-hidden border-t border-white/[0.06] bg-[#080916]/95 text-center sm:hidden"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ maxHeight: "100vh" }}
          transition={{ duration: 1 }}
        >
          <nav className="pb-5">
            <Navigation onNavigate={handleCloseMenu} />
          </nav>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
