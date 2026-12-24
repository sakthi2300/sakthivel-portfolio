import Internships from "./Internships";
import {
  personalInfo,
  experiences,
  education,
  skillCategories,
} from "../../data/portfolioData";
export default function Experience() {
  return (
    <section className="block experience" id="experience">
      <div id="about">
        <small>About me</small>
        <h2>Experience & skills</h2>
        <p>
          Based in {personalInfo.location}. I work across frontend and backend
          development, with a focus on Java, Spring Boot, REST APIs and
          real-time web applications.
        </p>
        <div className="actions">
          <a className="btn" href={personalInfo.resumeUrl} download>
            Download resume
          </a>
        </div>
        <details>
          <summary>More about me</summary>
          <p>{personalInfo.about}</p>
        </details>
      </div>
      <div className="experience-history">
        <article className="entry" id="education">
          <small>{education.period}</small>
          <h3>{education.degree}</h3>
          <p>{education.institution}</p>
          <p>CGPA {education.cgpa}</p>
        </article>
      </div>
      <Internships jobs={experiences} />
      <article id="skills">
        <h3>Technical skills</h3>
        <dl>
          {skillCategories.map((group) => (
            <div key={group.title}>
              <dt>{group.title}</dt>
              <dd>{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </article>
    </section>
  );
}
