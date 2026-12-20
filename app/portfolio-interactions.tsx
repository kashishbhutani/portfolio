"use client";

import { Children, useEffect, useState, type ReactNode } from "react";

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
      document.querySelectorAll<HTMLAnchorElement>(".nav-links a").forEach((link) => {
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
