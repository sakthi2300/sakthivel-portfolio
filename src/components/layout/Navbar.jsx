import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState, useRef, useLayoutEffect } from "react";
import { navLinks } from "../../data/portfolioData";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const header = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useLayoutEffect(() => {
    const bar = header.current;
    const footer = document.querySelector("footer");
    const root = document.documentElement;
    const sections = [...document.querySelectorAll("main > section")];
    let height;
    let alignedTarget;
    let viewportWidth, viewportHeight;
    function viewportChanged() {
      return viewportWidth !== window.innerWidth || viewportHeight !== window.innerHeight;
    }
    function update() {
      if (viewportChanged()) return;
      setScrolled(window.scrollY > 10);
      const current = sections.filter(section =>
        section.getBoundingClientRect().top <= height + 24
      ).at(-1);
      const bottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      alignedTarget = current && Math.abs(current.getBoundingClientRect().top - height) < 2
        ? current : null;
      const currentHash = current?.id === "projects" ? "#work" : current ? "#" + current.id : "";
      setActive(bottom ? "#contact" : currentHash);
    }
    function measure() {
      // Keep an aligned destination in place on rotation or browser toolbar changes.
      // A reader partway through a section retains normal browser scroll anchoring.
      const target = viewportChanged() ? alignedTarget : null;
      viewportWidth = window.innerWidth;
      viewportHeight = window.innerHeight;
      root.style.setProperty("--footer-height", footer.getBoundingClientRect().height + "px");
      height = bar.getBoundingClientRect().height;
      root.style.setProperty("--header-height", height + "px");
      target?.scrollIntoView({ behavior: "instant" });
      update();
    }
    function followHash() {
      setOpen(false);
      const hash = location.hash;
      const target = document.getElementById(hash.slice(1));
      if (target) {
        const alignTarget = () => {
          if (location.hash === hash) target.scrollIntoView({ behavior: "instant" });
        };
        requestAnimationFrame(alignTarget);
        document.fonts.ready.then(alignTarget);
      }
      update();
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    observer.observe(footer);
    observer.observe(document.querySelector("main"));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("hashchange", update);
    // The initial fragment may be resolved before React mounts the sections.
    followHash();
    return () => {
      observer.disconnect();
      root.style.removeProperty("--header-height");
      root.style.removeProperty("--footer-height");
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      window.removeEventListener("hashchange", update);
    };
  }, []);
  return (
    <header ref={header} className={scrolled ? "scrolled" : ""}>
      <nav
        className="wrap"
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            setOpen(false);
            menu.current.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <img className="brand-logo" src="/images/v4/coding-bird.svg" alt="" width="64" height="64" />
          <span className="brand-name">Sakthivel<span> S M</span></span>
        </a>
        <button
          ref={menu}
          id="menu"
          className="order-last"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <div id="links" className={open ? "links open" : "links"}>
          <div className="nav-pages">
            {navLinks.map(link => (
              <a key={link.href} href={link.href}
                aria-current={active === link.href ? "location" : undefined}
                onClick={() => setOpen(false)}>
                {link.href === "#experience" ? "About" : link.label}
              </a>
            ))}
            <a className="mobile-contact" href="#contact"
              aria-current={active === "#contact" ? "location" : undefined}
              onClick={() => setOpen(false)}>Let's Talk <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <a className="btn primary" href="#contact"
          aria-current={active === "#contact" ? "location" : undefined}
          onClick={() => setOpen(false)}>Let's Talk <ArrowUpRight size={16} aria-hidden="true" /></a>
      </nav>
    </header>
  );
}
