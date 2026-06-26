import { motion } from "framer-motion";
import {
  Code,
  Layout,
  Server,
  Brain,
  Database,
  Coffee,
  FileCode,
  Globe,
  Layers,
  Zap,
  GitBranch,
  Container,
  Cloud,
} from "lucide-react";
import { skillCategories } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";

const skillIcons = {
  Java: Coffee,
  Python: Code,
  JavaScript: FileCode,
  TypeScript: FileCode,
  Angular: Layers,
  React: Globe,
  Bootstrap: Layout,
  Tailwind: Layout,
  "Spring Boot": Server,
  "Node.js": Server,
  "REST APIs": Zap,
  WebSocket: Zap,
  "Generative AI": Brain,
  LLM: Brain,
  RAG: Brain,
  "Prompt Engineering": Brain,
  MySQL: Database,
  MongoDB: Database,
  Git: GitBranch,
  Docker: Container,
  AWS: Cloud,
};

const categoryIcons = {
  Programming: Code,
  Frontend: Layout,
  Backend: Server,
  AI: Brain,
  "Database & Tools": Database,
};

export default function Skills() {
  return (
    <section id="skills" className="relative section-padding bg-navy-light/30">
      <div className="absolute inset-0 dot-pattern opacity-[0.03] pointer-events-none" />

      <div className="container-custom relative">
        <SectionHeading
          tag="Skills"
          title="Technical Expertise"
          subtitle="Technologies and tools I use to bring ideas to life."
        />

        <div className="flex flex-wrap justify-center gap-6">
          {skillCategories.map((category, catIndex) => {
            const CategoryIcon = categoryIcons[category.title] || Code;
            return (
              <FadeIn
                key={category.title}
                delay={catIndex * 0.1}
                className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <motion.div
                  className="glass-card rounded-sm p-6 h-full group"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 flex items-center justify-center rounded-sm bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                      <CategoryIcon size={20} />
                    </div>
                    <h3 className="text-white font-semibold text-lg">{category.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const SkillIcon = skillIcons[skill] || Code;
                      return (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-300 bg-white/5 border border-white/10 rounded-sm hover:border-accent/30 hover:text-white transition-all duration-300"
                        >
                          <SkillIcon size={14} className="text-accent" />
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
