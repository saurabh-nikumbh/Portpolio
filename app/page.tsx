"use client";

import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Code2,
  Database,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Workflow
} from "lucide-react";
import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { profile, projects, skills } from "@/data/portfolio";

const sections = [
  { title: "Experience", description: "My journey across analytics, consulting and business intelligence.", href: "/experience", Icon: BriefcaseBusiness },
  { title: "Skills & tools", description: "The platforms and technologies I use to turn data into decisions.", href: "#skills", Icon: Code2 },
  { title: "Certifications", description: "Learning milestones and credentials across data and AI.", href: "/certifications", Icon: Award },
  { title: "About me", description: "A little more about my work, focus and approach.", href: "/about", Icon: Sparkles },
  { title: "Get in touch", description: "Have an interesting data challenge? Let’s connect.", href: "/contact", Icon: Mail },
  { title: "Projects", description: "Explore analytics, BI and applied AI case studies.", href: "/projects", Icon: Workflow }
];

const skillGroups = ["All", ...new Set(skills.map((skill) => skill.group))];

export default function Home() {
  const [activeGroup, setActiveGroup] = useState("All");
  const visibleSkills = activeGroup === "All"
    ? skills
    : skills.filter((skill) => skill.group === activeGroup);

  return (
    <main>
      <section className="container hero">
        <div className="hero-copy">
          <span className="status"><span className="status-dot" /> OPEN TO DATA OPPORTUNITIES</span>
          <p className="eyebrow" style={{ marginTop: 25 }}>DATA · INSIGHT · IMPACT</p>
          <h1>Hi, I’m {profile.name.split(" ")[0]}.<br /><span className="gradient">I make data useful.</span></h1>
          <p className="role-line"><Database size={16} /> {profile.role}</p>
          <p className="lead">{profile.summary}</p>
          <div className="hero-actions">
            <Link className="button" href="/projects">Explore my work <ArrowRight size={16} /></Link>
            <Link className="button-ghost" href="/contact">Let’s connect <ArrowUpRight size={15} /></Link>
          </div>
          <div className="social-links" aria-label="Social profiles">
            <span className="social-label">Find me on</span>
            <a className="icon-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={16} />
            </a>
            <a className="icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={16} />
            </a>
            <a className="icon-button" href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Illustrative analytics dashboard">
          <div className="visual-glow" />
          <div className="visual-top">
            <span>ANALYTICS AT A GLANCE</span>
            <span><span className="status-dot" /> INSIGHT MODE</span>
          </div>
          <div className="dashboard-preview">
            <div className="preview-card">
              <div className="preview-title"><span>Business intelligence</span><Database size={15} /></div>
              <strong className="preview-number">Data → Decisions</strong>
              <span className="preview-change"><ArrowUpRight size={13} /> Reporting with purpose</span>
            </div>
            <div className="preview-card">
              <div className="preview-title"><span>Based in</span><MapPin size={15} /></div>
              <strong className="preview-number">{profile.location.split(",")[0]}</strong>
              <span className="preview-change"><MapPin size={12} /> India · Open to remote</span>
            </div>
            <div className="preview-card wide">
              <div className="preview-title"><span>From raw data to useful insight</span><ArrowDownRight size={15} /></div>
              <div className="sparkline" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
            </div>
          </div>
          <div className="visual-caption"><Sparkles size={14} /> Turning complex questions into clear, actionable insights.</div>
        </div>
      </section>

      <section className="container section" aria-labelledby="featured-heading">
        <div className="section-head">
          <div>
            <div className="eyebrow">SELECTED WORK</div>
            <h2 id="featured-heading">Featured projects</h2>
            <p className="muted">Analytics, BI and applied AI concepts from my portfolio.</p>
          </div>
          <Link className="text-link" href="/projects">All projects <ArrowUpRight size={15} /></Link>
        </div>
        <div className="grid-3">
          {projects.slice(0, 3).map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>

      <section className="container section" aria-labelledby="explore-heading">
        <div className="section-head">
          <div>
            <div className="eyebrow">EXPLORE</div>
            <h2 id="explore-heading">A little more about my work</h2>
            <p className="muted">Pick a section to explore my experience, toolkit and interests.</p>
          </div>
        </div>
        <div className="explore-grid">
          {sections.map(({ title, description, href, Icon }) => (
            <Link className="explore-card" href={href} key={title}>
              <span className="explore-icon"><Icon size={18} /></span>
              <h3>{title}<ArrowUpRight size={15} /></h3>
              <p>{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section" id="skills" aria-labelledby="skills-heading">
        <div className="section-head">
          <div>
            <div className="eyebrow">CAPABILITIES</div>
            <h2 id="skills-heading">Tools I work with</h2>
            <p className="muted">Filter by focus area to see the technologies in my toolkit.</p>
          </div>
        </div>
        <div className="skills-toolbar" role="group" aria-label="Filter skills by category">
          {skillGroups.map((group) => (
            <button
              className="filter-button"
              type="button"
              key={group}
              aria-pressed={activeGroup === group}
              onClick={() => setActiveGroup(group)}
            >
              {group}
            </button>
          ))}
        </div>
        <div className="skill-grid" aria-live="polite">
          {visibleSkills.map((skill) => (
            <span className="chip" key={skill.name}><Code2 size={14} /> {skill.name}</span>
          ))}
        </div>
      </section>
    </main>
  );
}
