import { personalInfo } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";

export default function About() {
  return (
    <section id="about" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading
          tag="About Me"
          title="Who I Am"
          subtitle="Passionate about building intelligent systems and elegant user experiences."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn direction="right">
            <div className="relative">
              <div className="glass-card rounded-sm p-8 md:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl" />
                <p className="text-gray-300 text-base md:text-lg leading-relaxed relative z-10">
                  {personalInfo.about}
                </p>
              </div>
              <div className="absolute -bottom-3 -left-3 w-full h-full border border-accent/20 rounded-sm -z-10" />
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Focus", value: "AI & Full Stack" },
                { label: "Approach", value: "Problem Solver" },
                { label: "Passion", value: "Innovation" },
                { label: "Goal", value: "Impactful Tech" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="glass-card rounded-sm p-5 hover:-translate-y-1 transition-transform duration-300"
                >
                  <p className="text-xs text-accent uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
