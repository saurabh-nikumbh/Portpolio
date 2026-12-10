"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Award, BookOpen, BriefcaseBusiness, Code2, Mail, Menu, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { label: "About", id: "about", Icon: UserRound },
  { label: "Experience", id: "experience", Icon: BriefcaseBusiness },
  { label: "Projects", id: "projects", Icon: BriefcaseBusiness },
  { label: "Extras", id: "extras", Icon: Award },
  { label: "Blogs", id: "blogs", Icon: BookOpen },
  { label: "Skills", id: "skills", Icon: Code2 },
  { label: "Contact", id: "contact", Icon: Mail }
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveSection(visible[0].target.id);
    }, { rootMargin: "-18% 0px -70% 0px", threshold: 0 });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Main navigation">
        <Link className="brand" href="/#home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><BriefcaseBusiness size={17} /></span>
          <span>Saurabh Nikumbh<span className="brand-dot">.</span></span>
        </Link>
        <div className={`nav-links${menuOpen ? " is-open" : ""}`}>
          {links.map(({ label, id, Icon }) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-label={label}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <Link className="button button-small" href="/#contact">
            Contact <ArrowUpRight size={14} />
          </Link>
          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
