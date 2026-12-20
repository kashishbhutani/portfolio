"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

export function PortfolioNavigation() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div className="nav-menu" ref={menu} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
    }}>
      <div className="nav-shortcuts">
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#work" onClick={() => setOpen(false)}>Work</a>
        <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
        <a className="shortcut-contact" href="#contact" onClick={() => setOpen(false)}>Let&apos;s talk</a>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="section-navigation" onClick={() => setOpen(!open)}>More <span aria-hidden="true" /></button>
      </div>
      <div id="section-navigation" className={`nav-links${open ? " is-open" : ""}`} onClick={() => setOpen(false)}>
        <a href="#about">About</a>
        <a href="#work">Work</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#recommendations">Recommendations</a>
        <a className="nav-contact" href="#contact">Let&apos;s talk</a>
      </div>
    </div>
  );
}

export function PortfolioMotion() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main > section[id]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      }
    }, { threshold: 0.08 });
    sections.forEach((section) => observer.observe(section));
    const update = () => {
      const distance = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty("--progress", String(distance > 0 ? scrollY / distance : 0));
      let current = "top";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 180) current = section.id;
      });
      document.querySelectorAll<HTMLAnchorElement>(".nav-menu a").forEach((link) => {
        if (link.hash === `#${current}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);
  return <div className="reading-progress" aria-hidden="true" />;
}

export function ProjectExplorer({ children, categories }: { children: ReactNode; categories: string[] }) {
  const [filter, setFilter] = useState("All work");
  const visibleProjects = Children.toArray(children).filter((_, index) => filter === "All work" || categories[index] === filter);
  return (
    <>
      <div className="work-filters" role="group" aria-label="Filter selected work">
        {["All work", ...new Set(categories)].map((label) => (
          <button type="button" key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>
        ))}
      </div>
      <div className="projects-grid" data-filter={filter}>
        {visibleProjects}
      </div>
      <p className="work-count" role="status">{visibleProjects.length} selected {visibleProjects.length === 1 ? "project" : "projects"}</p>
    </>
  );
}
