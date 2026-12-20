import { Globe, CalendarDays, LayoutDashboard, Layers, Cable, Wrench } from "lucide-react";

const services = [
  [Globe, "Business websites", "Give visitors a clear view of your services and an easy way to enquire from any device."],
  [CalendarDays, "Booking systems", "Let customers check availability, estimate costs and request dates before they contact you."],
  [LayoutDashboard, "Internal dashboards", "Bring records, charts and daily updates into one place so your team can spot what needs attention."],
  [Layers, "Full-stack web applications", "Give customers and staff their own workspaces, with shared data and access tailored to each role."],
  [Cable, "API integrations", "Connect the tools your team uses so information moves between them without repeated data entry."],
  [Wrench, "Website maintenance and optimization", "Keep your site usable with bug fixes, faster pages and improvements for smaller screens."],
];

export default function Services() {
  return (
    <section className="block" id="services">
      <small>Freelance services</small>
      <h2>What I can build for you</h2>
      <div className="cards">
        {services.map(([Icon, title, description]) => (
          <article className="portfolio-card service-card" key={title}>
            <Icon size={26} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <div className="actions">
        <a className="btn primary" href="#contact">Discuss your project</a>
      </div>
    </section>
  );
}
