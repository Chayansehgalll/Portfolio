import HeroText from "../components/HeroText";
import HeroProjectShowcase from "../components/HeroProjectShowcase";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden pt-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(75,58,150,0.2),transparent_42%)]" />
        <div className="absolute -right-32 top-1/4 size-[28rem] rounded-full bg-violet-500/10 blur-[100px]" />
        <div className="absolute -left-40 bottom-0 size-[24rem] rounded-full bg-cyan-500/[0.06] blur-[100px]" />
      </div>

      <HeroText />

      <HeroProjectShowcase />
    </section>
  );
};

export default Hero;
