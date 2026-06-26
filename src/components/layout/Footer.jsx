import { personalInfo } from "../../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-navy-light/50">
      <div className="container-custom section-padding !py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm">
          © {year} {personalInfo.name}. All rights reserved.
        </p>
        <p className="text-gray-600 text-xs tracking-wider uppercase">
          Built with React · Tailwind · Framer Motion
        </p>
      </div>
    </footer>
  );
}
