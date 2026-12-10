"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Award, BriefcaseBusiness, House, Mail, Menu, UserRound, X } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { label: "Home", href: "/", Icon: House },
  { label: "About", href: "/about", Icon: UserRound },
  { label: "Projects", href: "/projects", Icon: BriefcaseBusiness },
  { label: "Experience", href: "/experience", Icon: BriefcaseBusiness },
  { label: "Certifications", href: "/certifications", Icon: Award },
  { label: "Contact", href: "/contact", Icon: Mail }
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Main navigation">
        <Link className="brand" href="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><BriefcaseBusiness size={17} /></span>
          <span>Saurabh Nikumbh<span className="brand-dot">.</span></span>
        </Link>
        <div className={`nav-links${menuOpen ? " is-open" : ""}`}>
          {links.map(({ label, href, Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <Link className="button button-small" href="/resume/Saurabh_Nikumbh_Resume.pdf">
            Resume <ArrowUpRight size={14} />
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
