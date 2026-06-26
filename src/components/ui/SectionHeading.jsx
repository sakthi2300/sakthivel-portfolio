import { motion } from "framer-motion";

export default function SectionHeading({
  tag,
  title,
  subtitle,
  align = "center",
  className = "",
}) {
  const alignClass =
    align === "left" ? "text-left" : align === "right" ? "text-right" : "text-center";

  return (
    <motion.div
      className={`mb-14 md:mb-16 ${alignClass} ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
    >
      {tag && (
        <span className="inline-block mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-accent">
          {tag}
        </span>
      )}
      <h2
        className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-4"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
