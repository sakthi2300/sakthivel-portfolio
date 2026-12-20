import { useRef, useState } from "react";
import { ArrowUpRight, Play, CalendarCheck, Calculator, MessageCircle, SlidersHorizontal } from "lucide-react";

import "./RentalShowcase.css";

const demoUrl = "https://sri-mobile-travels-demo.sri-web-projects.workers.dev/";
const sampleRates = { Hatchback: 1500, Sedan: 2000, SUV: 3000 };
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
});

const features = [
  [CalendarCheck, "Live availability", "Check all four cars for booked dates and scheduled maintenance."],
  [Calculator, "Date-based pricing", "Choose pickup and return dates to calculate the rental cost."],
  [MessageCircle, "WhatsApp enquiries", "Prepare a message with the vehicle, dates and estimate for the owner."],
  [SlidersHorizontal, "Admin dashboard", "Update rates, record bookings and block maintenance dates."],
];
const technologies = ["React", "Cloudflare Workers", "Workers KV", "WhatsApp"];

function RentalEstimator() {
  const [category, setCategory] = useState("Sedan");
  const [days, setDays] = useState(3);
  const rate = sampleRates[category];
  const duration = days === 1 ? "1 day" : days + " days";

  return (
    <div className="demo">
      <small>Interactive demo · Sample rates</small>
      <h4>Rental estimate</h4>
      <label htmlFor="vehicle">Vehicle category</label>
      <select id="vehicle" value={category} onChange={(event) => setCategory(event.target.value)}>
        {Object.keys(sampleRates).map(name => <option key={name}>{name}</option>)}
      </select>
      <div className="row">
        <label htmlFor="days">Rental duration</label>
        <b id="duration">{duration}</b>
      </div>
      <input type="range" min="1" max="14" id="days" value={days}
        aria-valuetext={duration} onChange={(event) => setDays(event.target.valueAsNumber)} />
      <p>Illustrative prices only. No booking is made.</p>
      <div className="row">
        <span>{currency.format(rate)} / day</span>
        <output htmlFor="vehicle days" id="total" aria-label="Estimated total">
          <span key={rate * days}>{currency.format(rate * days)}</span>
        </output>
      </div>
    </div>
  );
}

const mediaPath = "/project/sri-travels/";

function ProjectVideo() {
  const player = useRef(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  async function watch() {
    const video = player.current;
    setFailed(false);
    video.src = mediaPath + "sri-travels-promo.mp4";
    video.controls = true;
    setStarted(true);
    try {
      await video.play();
      video.focus({ preventScroll: true });
    } catch (error) {
      if (error.name !== "AbortError") setFailed(true);
    }
  }

  return (
    <div className="rental-preview">
      <div className="preview-bar"><i aria-hidden="true" />Sri Mobile &amp; Travels</div>
      <div className="preview-stage">
        <video ref={player} preload="none" playsInline
          poster={mediaPath + "Screenshot%202026-12-20%20180153.png"}
          aria-label="Sri Mobile & Travels project demonstration"
          aria-describedby="rental-features"
          onError={() => setFailed(true)} />
        {(!started || failed) && (
          <button type="button" className="preview-play" onClick={watch}>
            <Play size={24} fill="currentColor" aria-hidden="true" />
            {failed ? "Retry video" : "Watch project demo · 30 sec"}
          </button>
        )}
      </div>
      {failed && <p role="alert">Video unavailable. <a href={mediaPath + "sri-travels-promo.mp4"}>Open the MP4 directly</a></p>}
    </div>
  );
}

export default function RentalShowcase() {
  return (
    <article className="rental" aria-labelledby="rental-title">
      <div className="rental-intro">
        <div className="rental-copy">
          <small>Featured Client Project</small>
          <h3 id="rental-title">Sri Mobile &amp; Travels</h3>
          <h4>Full-stack car rental platform</h4>
          <p>Renters need to know which cars are available and what their trip will cost.
            I connected a four-car fleet calendar to the owner’s dashboard so customers
            can check dates, estimate rent and send an enquiry through WhatsApp.</p>
          <ul className="tech-badges" aria-label="Technology stack">
            {technologies.map(technology => <li key={technology}>{technology}</li>)}
          </ul>
          <div className="actions">
            <a className="btn primary" href="#contact">Request a similar website</a>
            <a className="textlink" href={demoUrl} target="_blank" rel="noopener noreferrer">
              Visit live demo <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <ProjectVideo />
      </div>
      <details>
        <summary>Features &amp; rental calculator</summary>
        <div className="rental-details">
          <ul className="rental-features" id="rental-features">
            {features.map(([Icon, title, description]) => (
              <li key={title}>
                <Icon size={22} aria-hidden="true" />
                <div><h4>{title}</h4><p>{description}</p></div>
              </li>
            ))}
          </ul>
          <RentalEstimator />
        </div>
      </details>
    </article>
  );
}
