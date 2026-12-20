import { MotionConfig, motion } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ParticleBackground from "./components/ui/ParticleBackground";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Services from "./components/sections/Services";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top">
        <ParticleBackground />
        <a className="sr-only focus:not-sr-only" href="#main">
          Skip to content
        </a>
        <Navbar />
        <motion.main
          id="main"
          initial={window.location.hash ? false : { y: 6 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <Hero />
          <Projects />
          <Services />
          <Experience />
          <Contact />
        </motion.main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
