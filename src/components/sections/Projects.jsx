import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "../ui/SocialIcons";
import { projects } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";

const filters = ["All Work", "Personal Project"];

const projectGradients = [
  "from-red-600/30 via-red-500/10 to-transparent",
  "from-blue-600/30 via-indigo-500/10 to-transparent",
  "from-emerald-600/30 via-teal-500/10 to-transparent",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All Work");

  return (
    <section id="projects" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading
          tag="Portfolio"
          title="Featured Projects"
          subtitle="Real-world applications built with modern technologies and best practices."
        />

        <FadeIn>
          <div className="flex justify-center gap-2 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 text-sm font-medium tracking-wide uppercase transition-all duration-300 rounded-sm cursor-pointer ${
                  activeFilter === filter
                    ? "bg-accent text-white shadow-lg shadow-accent/25"
                    : "text-gray-400 border border-white/10 hover:border-accent/30 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => (
              <FadeIn key={project.id} delay={index * 0.1}>
                <motion.article
                  layout
                  className="glass-card rounded-sm overflow-hidden group h-full flex flex-col"
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <div
                    className={`relative h-48 md:h-52 bg-gradient-to-br ${projectGradients[index]} overflow-hidden`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-serif text-4xl font-bold text-white/10 group-hover:text-white/20 transition-colors duration-500">
                        {project.title.charAt(0)}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-navy/40 group-hover:bg-navy/20 transition-colors duration-500" />
                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View project"
                        className="w-9 h-9 flex items-center justify-center rounded-sm bg-accent text-white hover:bg-red-500 transition-colors cursor-pointer"
                      >
                        <ExternalLink size={16} />
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View source"
                        className="w-9 h-9 flex items-center justify-center rounded-sm bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                      >
                        <GitHubIcon size={16} />
                      </a>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-white font-semibold text-xl mb-1 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-accent/80 text-xs uppercase tracking-wider mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs text-gray-400 bg-white/5 border border-white/8 rounded-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              </FadeIn>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
