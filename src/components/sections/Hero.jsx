import { useRef, useEffect } from "react";
import { mountStack } from "../ui/stack";
import { personalInfo, socialLinks } from "../../data/portfolioData";
export default function Hero() {
  const canvas = useRef(null);
  useEffect(() => mountStack(canvas.current), []);
  return (
    <section className="hero" id="hero">
      <div className="hero-copy">
        <div className="status">
          Open to freelance projects and full-time roles
        </div>
        <h1>
          Full-stack
          <br />
          <span>developer.</span>
        </h1>
        <p>
          I'm {personalInfo.name.trim()}. I build websites and web apps that help
          businesses take enquiries, manage bookings and keep teams connected.
        </p>
        <div className="actions">
          <a className="btn primary" href="#work">
            Explore my work
          </a>
          <a className="btn" href="#contact">
            Discuss a project
          </a>
        </div>
        <div className="social">
          {["GitHub", "LinkedIn"].map((label) => (
            <a
              key={label}
              href={socialLinks.find((link) => link.label === label).href}
            >
              {label}
            </a>
          ))}
          <a href={personalInfo.resumeUrl} target="_blank" rel="noopener">
            View resume
          </a>
        </div>
      </div>
      <div className="art">
        <canvas
          ref={canvas}
          role="img"
          aria-label="Four layers of my stack: React and Angular, Java and Spring Boot, MySQL and MongoDB, Docker and AWS."
        ></canvas>
      </div>
    </section>
  );
}
