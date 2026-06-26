import { motion } from "framer-motion";
import { FolderOpen, Briefcase, Brain, Code2 } from "lucide-react";
import { stats } from "../../data/portfolioData";
import AnimatedCounter from "../ui/AnimatedCounter";
import FadeIn from "../ui/FadeIn";

const iconMap = {
  folder: FolderOpen,
  briefcase: Briefcase,
  brain: Brain,
  code: Code2,
};

export default function Stats() {
  return (
    <section className="relative section-padding !py-12 md:!py-16">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => {
            const Icon = iconMap[stat.icon];
            return (
              <FadeIn key={stat.label} delay={index * 0.1}>
                <motion.div
                  className="glass-card rounded-sm p-6 md:p-8 group cursor-default"
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-sm bg-accent/10 text-accent mb-4 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    <Icon size={20} />
                  </div>
                  <p className="text-3xl md:text-4xl font-bold text-white mb-1">
                    {stat.text ? (
                      stat.text
                    ) : (
                      <>
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </>
                    )}
                  </p>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
