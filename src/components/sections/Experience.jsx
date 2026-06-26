import { motion } from "framer-motion";
import { experiences } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";

export default function Experience() {
  return (
    <section id="experience" className="relative section-padding bg-navy-light/30 overflow-hidden">
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent hidden md:block" />

      <div className="container-custom relative">
        <SectionHeading tag="Career" title="My Experiences" />

        <div className="relative max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <FadeIn key={exp.step} delay={index * 0.15}>
              <div className="relative">
                <div className="hidden md:flex items-center justify-center mb-12">
                  <div className="flex items-center gap-4 w-full">
                    <div className="flex-1 h-px bg-accent/30" />
                    <motion.div
                      className="w-4 h-4 rounded-full bg-accent border-4 border-navy shadow-lg shadow-accent/30"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="text-accent font-mono text-sm tracking-wider px-4">
                      {exp.period}
                    </span>
                    <div className="flex-1 h-px bg-accent/30" />
                  </div>
                </div>

                <motion.div
                  className="glass-card rounded-sm p-6 md:p-8 mb-8 md:mb-12 mx-auto w-full max-w-3xl"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent">
                        Step {exp.step}
                      </span>
                      <h3 className="text-white text-xl md:text-2xl font-semibold mt-1">
                        {exp.role}
                      </h3>
                      <p className="text-gray-400 mt-1">
                        {exp.company}{" "}
                        <span className="text-gray-600 md:hidden">· {exp.period}</span>
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-gray-400 text-sm md:text-base">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
