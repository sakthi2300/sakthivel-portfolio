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
    const root = document.documentElement;
    const sections = [...document.querySelectorAll("main > section")];
    let height;
    function update() {
      setScrolled(window.scrollY > 10);
      const current = sections.filter(section =>
        section.getBoundingClientRect().top <= height + 24
      ).at(-1);
      const bottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      const currentHash = current?.id === "projects" ? "#work" : current ? "#" + current.id : "";
      setActive(bottom ? "#contact" : currentHash);
    }
    function measure() {
      height = bar.getBoundingClientRect().height;
      root.style.setProperty("--header-height", height + "px");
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
    observer.observe(document.querySelector("main"));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("hashchange", update);
    // The initial fragment may be resolved before React mounts the sections.
    followHash();
    return () => {
      observer.disconnect();
      root.style.removeProperty("--header-height");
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
          <img className="brand-logo" src="/v3-logo-black.png" alt="" width="961" height="567" />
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
