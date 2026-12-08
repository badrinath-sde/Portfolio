"use client";

import { useState, useEffect } from "react";

const SECTIONS = [
  { id: "hero", label: "Intro", num: "01" },
  { id: "projects", label: "Projects", num: "02" },
  { id: "about", label: "Tools", num: "03" },
  { id: "experience", label: "Exp", num: "04" },
  { id: "contact", label: "Contact", num: "05" },
];

export default function SectionNav() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.4;
      let current = SECTIONS[0].id;

      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const absTop = rect.top + window.scrollY;
        if (absTop <= scrollMid) {
          current = sec.id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    const initTimer = setTimeout(updateActiveSection, 150);

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, []);

  return (
    <nav className="section-side-nav" aria-label="Section navigator">
      <div className="section-side-nav-track">
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={`section-nav-item ${isActive ? "is-active" : ""}`}
              aria-label={`Jump to ${sec.label}`}
              aria-current={isActive ? "location" : undefined}
            >
              <span className="section-nav-label">{sec.label}</span>
              <span className="section-nav-num">{sec.num}</span>
              <span className="section-nav-tick" />
            </a>
          );
        })}
      </div>
    </nav>
  );
}
