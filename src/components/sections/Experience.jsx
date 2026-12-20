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
        {experiences.map((job) => (
          <article className="entry" key={job.company}>
            <small>{job.period}</small>
            <h3>{job.role}</h3>
            <strong>{job.company}</strong>
            <ul className="mt-3 list-disc pl-5 space-y-2 text-[#b2bfd5] marker:text-cyan-300">
              {job.highlights.map(point => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
        <article className="entry" id="education">
          <small>{education.period}</small>
          <h3>{education.degree}</h3>
          <p>{education.institution}</p>
          <p>CGPA {education.cgpa}</p>
        </article>
      </div>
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
