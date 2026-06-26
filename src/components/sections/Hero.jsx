import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { personalInfo, socialLinks } from "../../data/portfolioData";
import { socialIconMap } from "../ui/SocialIcons";
import Button from "../ui/Button";
import FadeIn from "../ui/FadeIn";

const socialIcons = socialIconMap;

export default function Hero() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center section-padding pt-28 md:pt-32 overflow-hidden"
    >
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-32 left-8 w-32 h-32 dot-pattern opacity-30 pointer-events-none" />
      <div className="absolute bottom-32 right-8 w-48 h-48 dot-pattern opacity-20 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <FadeIn delay={0.1}>
              <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase bg-accent/15 text-accent border border-accent/30 rounded-sm mb-6">
                Welcome!
              </span>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1
                className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-4"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {personalInfo.name.split(" ").slice(0, -1).join(" ")}
                <br />
                <span className="text-gradient">{personalInfo.name.split(" ").slice(-1)}</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-accent font-medium text-lg md:text-xl mb-3 tracking-wide">
                {personalInfo.title}
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-lg mb-8">
                {personalInfo.subtitle}
              </p>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="flex flex-wrap gap-4 mb-10">
                <Button href={personalInfo.resumeUrl} variant="primary">
                  <Download size={18} />
                  Download Resume
                </Button>
                <Button variant="outline" onClick={scrollToContact}>
                  <Mail size={18} />
                  Contact Me
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.6}>
              <div className="flex items-center gap-4">
                <span className="text-xs text-gray-500 uppercase tracking-widest">Follow Me</span>
                <div className="flex gap-3">
                  {socialLinks.map((link) => {
                    const Icon = socialIcons[link.icon];
                    return (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        className="w-10 h-10 flex items-center justify-center rounded-sm border border-white/10 text-gray-400 hover:text-accent hover:border-accent/40 hover:bg-accent/10 transition-all duration-300"
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon size={18} />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.3} direction="left" className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <motion.div
                className="absolute -top-4 -right-4 w-72 h-72 md:w-80 md:h-80 rounded-full bg-accent glow-red"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl shadow-accent/20">
                <img
                  src="/profile.png"
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="hidden 2xl:flex flex-col items-center absolute -right-16 top-1/2 -translate-y-1/2 gap-4">
                <span
                  className="text-[10px] tracking-[0.3em] uppercase text-gray-500 whitespace-nowrap"
                  style={{ writingMode: "vertical-rl" }}
                >
                  Follow Me On
                </span>
                <div className="flex flex-col gap-3">
                  {socialLinks.map((link) => {
                    const Icon = socialIcons[link.icon];
                    return (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-accent/10 text-accent border border-accent/30 hover:bg-accent hover:text-white transition-all duration-300"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Icon size={16} />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
