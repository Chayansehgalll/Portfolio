import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experiences from "./sections/Experiences";
import Testimonial from "./sections/Testimonial";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Resume from "./sections/Resume";
import WhyHireMe from "./sections/WhyHireMe";
import MatrixSpotlight from "./components/MatrixSpotlight";
import WhatsAppHireMe from "./components/WhatsAppHireMe";

const App = () => {
  return (
    <>
      <MatrixSpotlight />
      <div className="relative z-10 w-full">
        <Navbar />
        <Hero />
        <About />
        <WhyHireMe />
        <Projects />
        <Experiences />
        <Resume />
        <Testimonial />
        <Contact />
        <Footer />
      </div>
      <WhatsAppHireMe />
    </>
  );
};

export default App;
