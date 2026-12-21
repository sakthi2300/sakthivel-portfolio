import CompactDetails from "../ui/CompactDetails";
import { Activity, ArrowUpRight, Clapperboard, CodeXml, Database, Server } from "lucide-react";
import "./PortfolioCards.css";
import { projects } from "../../data/portfolioData";
import RentalShowcase from "./RentalShowcase";

function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <div className="project-visual">
        <img src={project.image} alt="HobbyHub homepage with Create a Group and Find a Group options" loading="lazy" />
      </div>
    );
  }
  const Symbol = project.id === 1 ? Activity : Clapperboard;
  return (
    <div className="project-visual schematic" aria-hidden="true">
      <CodeXml /><span /><Symbol size={44} /><span />
      {project.id === 1 ? <Server /> : <Database />}
    </div>
  );
}

export default function Projects() {
  return (
    <>
      <section className="block featured-work" id="work">
        <div className="row work-heading">
          <h2>Selected work.</h2>
          <a href="#projects">View all projects <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <RentalShowcase />
      </section>
      <section className="block personal-projects" id="projects">
        <small>Portfolio</small>
        <h2>Personal Projects</h2>
        <div className="cards personal-projects-grid">
          {projects.map((project) => (
            <article className="portfolio-card" key={project.id}>
              <ProjectVisual project={project} />
              <div className="project-body">
                <small>{project.subtitle}</small>
                <h3>{project.title}</h3>
                <CompactDetails label="Project details">
                  <p>{project.description}</p>
                  <ul className="project-features">
                    {project.features.map(feature => <li key={feature}>{feature}</li>)}
                  </ul>
                  <ul className="tech-badges" aria-label="Technology stack">
                    {project.tech.map(tech => <li key={tech}>{tech}</li>)}
                  </ul>
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub (opens in a new tab)`}>
                    View on GitHub <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </CompactDetails>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
