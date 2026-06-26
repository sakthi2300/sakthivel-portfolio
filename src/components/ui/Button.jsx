import { motion } from "framer-motion";

const variants = {
  primary: "bg-accent text-white hover:bg-red-500 shadow-lg shadow-accent/25 hover:shadow-accent/40",
  outline:
    "border border-accent/60 text-white hover:bg-accent/10 hover:border-accent backdrop-blur-sm",
  ghost: "text-gray-300 hover:text-white hover:bg-white/5",
};

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  download,
  type = "button",
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide uppercase transition-all duration-300 rounded-sm cursor-pointer";

  const combined = `${baseClasses} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        className={combined}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={combined}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
