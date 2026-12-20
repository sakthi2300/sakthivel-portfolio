import { useState } from "react";
import { BriefcaseBusiness, Copy, Download, PanelsTopLeft } from "lucide-react";
import { personalInfo, socialLinks } from "../../data/portfolioData";
import "./Contact.css";

const projectTypes = [
  "Business website", "Booking system", "Internal dashboard",
  "Full-stack application", "API integration", "Website maintenance", "Other",
];

const email = { name: "email", label: "Email", type: "email", autoComplete: "email" };
const company = { name: "company", label: "Company name", autoComplete: "organization" };
const enquiries = [
  {
    id: "project",
    icon: PanelsTopLeft,
    title: "Hire me for a project",
    intro: "Tell me what you want to build, who it’s for and when you need it.",
    action: "Start a project",
    heading: "Project enquiry",
    fields: [
      { name: "name", label: "Name", autoComplete: "name" },
      email,
      { ...company, label: "Business or company name", optional: true },
      { name: "projectType", label: "Project type", options: projectTypes },
      { name: "budget", label: "Estimated budget", optional: true, placeholder: "Include currency, e.g. EUR or USD" },
      { name: "timeline", label: "Expected timeline", optional: true },
      { name: "description", label: "Project description", multiline: true },
    ],
    subject: data => "Project enquiry: " + data.projectType + " from " + data.name,
  },
  {
    id: "role",
    icon: BriefcaseBusiness,
    title: "Recruit me",
    intro: "Share a software development role, your team’s stack and how you work.",
    action: "Discuss a role",
    heading: "Role enquiry",
    fields: [
      { name: "name", label: "Recruiter name", autoComplete: "name" },
      company,
      email,
      { name: "jobTitle", label: "Job title" },
      { name: "employment", label: "Employment type", options: ["Full-time", "Part-time", "Contract", "Internship", "Other"] },
      { name: "workplace", label: "Work arrangement", options: ["Remote", "Hybrid", "Onsite"] },
      { name: "information", label: "Additional information", multiline: true, optional: true },
    ],
    subject: data => "Role enquiry: " + data.jobTitle + " at " + data.company,
  },
];

function EnquiryForm({ enquiry, active }) {
  function compose(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const lines = [];
    for (const field of enquiry.fields) {
      const value = data[field.name].trim();
      if (!value && !field.optional) {
        const control = form.elements.namedItem(field.name);
        control.setCustomValidity("Please enter " + field.label.toLowerCase() + ".");
        control.reportValidity();
        return;
      }
      data[field.name] = value;
      if (value) lines.push(field.label + (field.multiline ? ":\n" : ": ") + value);
    }
    const subject = enquiry.subject(data);
    const body = "Hello Sakthivel,\n\n" + lines.join("\n\n");
    if (event.nativeEvent.submitter?.value === "mail") {
      window.location.href = "mailto:" + personalInfo.email +
        "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      return;
    }
    const query = new URLSearchParams({ view: "cm", to: personalInfo.email, su: subject, body });
    window.open("https://mail.google.com/mail/?" + query, "_blank", "noopener");
  }

  return (
    <form id={enquiry.id + "-form"} hidden={!active} aria-label={enquiry.heading}
      aria-describedby={enquiry.id + "-note"} onSubmit={compose}
      onInput={event => event.target.setCustomValidity("")}>
      <h3>{enquiry.heading}</h3>
      {enquiry.fields.map(({name, label, optional, options, multiline, ...props}) => (
        <label key={name} className={multiline ? "wide-field" : undefined}>
          {label}{optional && <span> (optional)</span>}
          {options ? (
            <select name={name} required defaultValue="">
              <option value="" disabled>Select an option</option>
              {options.map(option => <option key={option}>{option}</option>)}
            </select>
          ) : multiline ? (
            <textarea name={name} required={!optional} maxLength={1000} rows={4} />
          ) : (
            <input name={name} required={!optional} maxLength={120} {...props} />
          )}
        </label>
      ))}
      <p id={enquiry.id + "-note"}>Review the draft in Gmail or your email app. Nothing is sent until you press Send there.</p>
      <div className="actions">
        <button className="primary" type="submit" value="gmail">Open draft in Gmail</button>
        <button type="submit" value="mail">Use my email app</button>
      </div>
    </form>
  );
}

export default function Contact() {
  const [active, setActive] = useState(null);
  const [status, setStatus] = useState("Copy email");

  function toggle(id) {
    const opening = active !== id;
    setActive(opening ? id : null);
    if (opening) requestAnimationFrame(() => {
      const form = document.getElementById(id + "-form");
      form.elements[0].focus({ preventScroll: true });
      form.scrollIntoView({ block: "start" });
    });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the email address to copy it");
    }
  }

  return (
    <section className="block contact" id="contact">
      <small>Contact</small>
      <h2>Let’s work together.</h2>
      <p>Based in {personalInfo.location}, India. Available for remote work worldwide.</p>
      <div className="contact-options">
        {enquiries.map(({id, icon: Icon, title, intro, action}) => (
          <article key={id}>
            <Icon size={28} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{intro}</p>
            <button className={id === "project" ? "primary" : undefined}
              aria-expanded={active === id} aria-controls={id + "-form"}
              onClick={() => toggle(id)}>{action}</button>
          </article>
        ))}
      </div>
      {enquiries.map(enquiry => (
        <EnquiryForm key={enquiry.id} enquiry={enquiry} active={active === enquiry.id} />
      ))}
      <div className="actions contact-links">
        <a href={personalInfo.resumeUrl} download><Download size={18} aria-hidden="true" />Download resume</a>
        {socialLinks.map(link => (
          <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
        ))}
      </div>
      <div className="actions contact-direct">
        <a href={"mailto:" + personalInfo.email}>{personalInfo.email}</a>
        <button onClick={copy} aria-live="polite"><Copy size={16} aria-hidden="true" />{status}</button>
        <a href={"tel:" + personalInfo.phone}>{personalInfo.phone}</a>
      </div>
    </section>
  );
}
