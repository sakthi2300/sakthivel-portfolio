import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Send, Briefcase, Sparkles } from "lucide-react";
import { personalInfo } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";
import Button from "../ui/Button";

const contactCards = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    description: "Preferred contact method",
  },
  {
    icon: Phone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    description: "Available during business hours",
  },
  {
    icon: MapPin,
    label: "Location",
    value: personalInfo.location,
    href: null,
    description: "Open to remote & on-site roles",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.open(
      `https://mail.google.com/mail/?view=cm&to=${personalInfo.email}&su=${subject}&body=${body}`,
      "_blank"
    );
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="relative section-padding bg-navy-light/30 overflow-hidden">
      {/* Ambient glow effects */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="container-custom relative">
        <SectionHeading
          tag="Get In Touch"
          title="Contact Me"
          
        />
        {/* Status indicator */}
              <div className="mt-8 flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                </span>
                <span className="text-sm text-gray-400">
                  Currently open to new opportunities
                </span>
              </div>
           

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start mt-8 md:mt-12">
          
          {/* Left — Contact Info Cards */}
          <FadeIn direction="right">
            
            <div>
              <h3
                className="font-serif text-2xl md:text-3xl text-white mb-3"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                
                Let's Connect
              </h3>
              <p className="text-gray-400 mb-8 leading-relaxed text-sm md:text-base">
                I'm actively looking for opportunities where I can contribute my skills in
                AI and full-stack development. Feel free to reach out — I'd love to hear from you.
              </p>

              <div className="space-y-4">
                {contactCards.map((item, index) => {
                  const Icon = item.icon;
                  const card = (
                    <motion.div
                      className="glass-card rounded-sm p-5 group cursor-pointer relative overflow-hidden"
                      whileHover={{ y: -4, x: 4 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Accent border on hover */}
                      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent/0 group-hover:bg-accent transition-all duration-300" />

                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 flex items-center justify-center rounded-sm bg-accent/10 text-accent shrink-0 group-hover:bg-accent group-hover:text-white group-hover:shadow-lg group-hover:shadow-accent/20 transition-all duration-300">
                          <Icon size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-500 uppercase tracking-[0.15em] mb-0.5">
                            {item.label}
                          </p>
                          <p className="text-white font-medium group-hover:text-accent transition-colors truncate">
                            {item.value}
                          </p>
                          <p className="text-gray-600 text-xs mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );

                  return item.href ? (
                    <FadeIn key={item.label} delay={index * 0.1}>
                      <a href={item.href} className="block">
                        {card}
                      </a>
                    </FadeIn>
                  ) : (
                    <FadeIn key={item.label} delay={index * 0.1}>
                      {card}
                    </FadeIn>
                  );
                })}
              </div>

            
            </div>
          </FadeIn>

          {/* Right — Contact Form */}
          <FadeIn direction="left" delay={0.2}>
            <div className="glass-card rounded-sm p-6 md:p-8 relative overflow-hidden">
              {/* Subtle corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl pointer-events-none" />

              <h3
                className="font-serif text-2xl md:text-3xl text-white mb-2 relative z-10"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Send a Message
              </h3>
              <p className="text-gray-500 text-sm mb-6 relative z-10">
                Whether it's a job opportunity or just a hello — I'll get back to you promptly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs text-gray-500 uppercase tracking-[0.15em] mb-2">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs text-gray-500 uppercase tracking-[0.15em] mb-2">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs text-gray-500 uppercase tracking-[0.15em] mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all resize-none"
                    placeholder="Tell me about the role or opportunity..."
                  />
                </div>

                <Button type="submit" variant="primary" className="w-full sm:w-auto">
                  <Send size={18} />
                  {submitted ? "Opening Gmail..." : "Send Message"}
                </Button>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
