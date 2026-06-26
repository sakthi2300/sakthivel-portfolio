import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";
import { education } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";

export default function Education() {
  return (
    <section id="education" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading tag="Education" title="Academic Background" />

        <FadeIn>
          <motion.div
            className="glass-card rounded-sm p-8 md:p-10 max-w-3xl mx-auto relative overflow-hidden group"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors duration-500" />

            <div className="flex flex-col md:flex-row md:items-center gap-6 relative z-10">
              <div className="w-16 h-16 flex items-center justify-center rounded-sm bg-accent/10 text-accent shrink-0 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <GraduationCap size={32} />
              </div>

              <div className="flex-1">
                <h3 className="text-white text-xl md:text-2xl font-semibold mb-2">
                  {education.degree}
                </h3>
                <p className="text-gray-400 mb-4">{education.institution}</p>

                <div className="flex flex-wrap gap-4">
                  <span className="inline-flex items-center gap-2 text-sm text-gray-400">
                    <Calendar size={16} className="text-accent" />
                    {education.period}
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm text-gray-400">
                    <Award size={16} className="text-accent" />
                    CGPA: {education.cgpa}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}
