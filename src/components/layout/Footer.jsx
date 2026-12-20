import { personalInfo } from "../../data/portfolioData";
export default function Footer() {
  return (
    <footer className="wrap">
      <span>
        © {new Date().getFullYear()} {personalInfo.name}
      </span>
      <a href="#top">Back to top</a>
    </footer>
  );
}
