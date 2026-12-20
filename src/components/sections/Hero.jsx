import { ArrowUpRight } from "lucide-react";
import { useRef, useEffect } from "react";
import { mountStack } from "../ui/stack";
import { personalInfo } from "../../data/portfolioData";
export default function Hero() {
  const canvas = useRef(null);
  useEffect(() => mountStack(canvas.current), []);
  return (
    <section className="hero" id="hero">
      <div className="hero-copy">
        <div className="status">Available for work worldwide</div>
        <h1>Building digital<br />experiences that<br /><span>work for you.</span></h1>
        <p>Full-stack developer. Business websites. Custom web applications.</p>
        <div className="actions">
          <a className="btn primary" href="#work">Explore my work</a>
          <a className="btn" href={personalInfo.resumeUrl} download>
            Download CV <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
      <figure className="art">
        <canvas ref={canvas} role="img"
          aria-label="Animated technology stack including React, Angular, Java, Spring Boot, MySQL, MongoDB, Docker and AWS." />
        <figcaption>Design. Code. Deliver.</figcaption>
      </figure>
    </section>
  );
}
