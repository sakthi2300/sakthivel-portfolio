import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import "./Internships.css";

function Technologies({ items }) {
  if (!items.length) return null;
  return (
    <ul className="tech-badges" aria-label="Technologies and tools">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}

function InternshipCard({ job, onOpen }) {
  return (
    <article className="portfolio-card internship-card">
      <h4>{job.company}</h4>
      <strong>{job.role}</strong>
      {job.period && <small>{job.period}</small>}
      <p>{job.summary}</p>
      <Technologies items={job.technologies} />
      <button type="button" aria-haspopup="dialog"
        aria-label={"View Details for " + job.company} onClick={onOpen}>
        <span>View Details <ArrowUpRight size={17} aria-hidden="true" /></span>
      </button>
    </article>
  );
}

function InternshipDialog({ job, onDismiss }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function dismiss() {
    const dialog = ref.current;
    if (dialog.classList.contains("closing")) return;
    dialog.classList.add("closing");
    // Keep focus and scroll locked through the exit animation.
    Promise.allSettled(dialog.getAnimations().map(animation => animation.finished))
      .then(onDismiss);
  }

  const sections = [
    ["Responsibilities and contributions", [...job.responsibilities, ...job.contributions]],
    ["Projects and features developed", job.features],
  ];

  return (
    <dialog ref={ref} className="internship-dialog" aria-labelledby="internship-title"
      onCancel={event => {
        event.preventDefault();
        dismiss();
      }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) dismiss();
      }}>
      <div className="internship-bar">
        <small>{job.period || "Internship"}</small>
        <button type="button" aria-label="Close internship details" onClick={dismiss}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="internship-content">
        <h2 id="internship-title">{job.company}</h2>
        <strong>{job.role}</strong>
        <section>
          <h3>Internship overview</h3>
          <p>{job.overview || job.summary}</p>
        </section>
        {sections.map(([title, items]) => items.length > 0 && (
          <section key={title}>
            <h3>{title}</h3>
            <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
          </section>
        ))}
        {job.technologies.length > 0 && (
          <section>
            <h3>Technical skills and technologies</h3>
            <Technologies items={job.technologies} />
          </section>
        )}
        {job.skills && <section><h3>Key achievements and learning outcomes</h3><p>{job.skills}</p></section>}
      </div>
    </dialog>
  );
}

export default function Internships({ jobs }) {
  const [selected, setSelected] = useState(null);
  return (
    <section className="internships" aria-labelledby="internships-title">
      <h3 id="internships-title">Internships</h3>
      <div className="cards">
        {jobs.map(job => (
          <InternshipCard key={job.company} job={job} onOpen={() => setSelected(job)} />
        ))}
      </div>
      {selected && <InternshipDialog job={selected} onDismiss={() => setSelected(null)} />}
    </section>
  );
}
