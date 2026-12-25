import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { navLinks } from "../../data/portfolioData";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const header = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setOpen(false);
    }
    // A touch inside the menu can blur the toggle before the link gets its click.
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  useLayoutEffect(() => {
    const bar = header.current;
    const footer = document.querySelector("footer");
    const root = document.documentElement;
    const sections = [...document.querySelectorAll("main > section")];
    let height;
    let alignedTarget;
    let viewportWidth;
    function update() {
      if (viewportWidth !== window.innerWidth) return;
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
      // Mobile toolbar changes affect height during a swipe. Only realign on width changes.
      const target = viewportWidth !== window.innerWidth ? alignedTarget : null;
      if (viewportWidth !== window.innerWidth) {
        viewportWidth = window.innerWidth;
        // A toolbar or keyboard can resize the visual viewport mid-scroll.
        // Keep the initial layout until a width change (including rotation).
        if (viewportWidth <= 1024) {
          root.style.setProperty("--screen", root.clientHeight + "px");
        } else {
          root.style.removeProperty("--screen");
        }
        root.toggleAttribute("data-stacked-hero",
          viewportWidth <= 740 || (viewportWidth <= 1024 && root.clientHeight >= viewportWidth));
      }
      height = bar.getBoundingClientRect().height;
      const footerHeight = footer.getBoundingClientRect().height;
      root.style.setProperty("--footer-height", footerHeight + "px");
      root.style.setProperty("--header-height", height + "px");
      target?.scrollIntoView({ behavior: "instant" });
      update();
    }
    function onResize() {
      if (viewportWidth !== window.innerWidth) measure();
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
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("hashchange", update);
    // The initial fragment may be resolved before React mounts the sections.
    followHash();
    return () => {
      observer.disconnect();
      root.removeAttribute("data-stacked-hero");
      root.style.removeProperty("--screen");
      root.style.removeProperty("--header-height");
      root.style.removeProperty("--footer-height");
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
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
