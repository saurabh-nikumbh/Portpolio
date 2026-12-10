"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  BrainCircuit,
  Code2,
  Database,
  FileSpreadsheet,
  Github,
  GitBranch,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Workflow
} from "lucide-react";
import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { experience, profile, projects, skills } from "@/data/portfolio";

const skillGroups = ["All", ...new Set(skills.map((skill) => skill.group))];
const focusAreas = ["Business Intelligence", "Data Analytics", "Analytics Engineering", "Data Engineering", "Generative AI"];
const skillIconByName: Record<string, typeof Database> = {
  "SQL & PostgreSQL": Database,
  "Power BI": BarChart3,
  "Microsoft Fabric": Layers,
  Python: Code2,
  "Data Modeling": Workflow,
  "ETL & Data Pipelines": GitBranch,
  "Generative AI": Sparkles,
  "Prompt Engineering & RAG": BrainCircuit,
  Excel: FileSpreadsheet
};

export default function Home() {
  const [activeGroup, setActiveGroup] = useState("All");
  const visibleSkills = activeGroup === "All"
    ? skills
    : skills.filter((skill) => skill.group === activeGroup);

  return (
    <main>
      <section className="container hero" id="home">
        <div className="hero-identity">
          <div className="hero-portrait">
            <span className="portrait-icon portrait-icon-chart" aria-hidden="true"><BarChart3 size={19} /></span>
            <span className="portrait-icon portrait-icon-data" aria-hidden="true"><Database size={18} /></span>
            <div className="profile-photo-frame">
              <Image
                className="profile-photo"
                src="/images/saurabh-profile.png"
                alt="Portrait of Saurabh K. Nikumbh"
                width={1152}
                height={768}
                priority
                quality={90}
                sizes="(max-width: 640px) 112px, (max-width: 900px) 300px, 380px"
              />
            </div>
            <div className="portrait-note">
              <span className="status-dot" />
              <span><strong>Based in Pune</strong><small>India · Open to remote</small></span>
              <MapPin size={16} aria-hidden="true" />
            </div>
          </div>

          <div className="hero-copy">
            <span className="status"><span className="status-dot" /> OPEN TO DATA OPPORTUNITIES</span>
            <p className="eyebrow hero-eyebrow">DATA · INSIGHT · IMPACT</p>
            <h1>Hi, I’m {profile.name.split(" ")[0]}.<br /><span className="gradient">I make data useful.</span></h1>
            <p className="role-line"><Database size={16} /> {profile.role}</p>
          </div>
        </div>

        <div className="hero-details">
          <p className="lead">{profile.summary}</p>
          <div className="hero-actions">
            <Link className="button" href="/#projects">Explore my work <ArrowRight size={16} /></Link>
            <Link className="button-ghost" href="/#contact">Let’s connect <ArrowUpRight size={15} /></Link>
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
      </section>

      <section className="container section" id="about" aria-labelledby="about-heading">
        <div className="section-head">
          <div>
            <div className="eyebrow">ABOUT</div>
            <h2 id="about-heading">Building clarity from data.</h2>
          </div>
        </div>
        <div className="about-grid">
          <div className="about-copy">
            <p className="lead">{profile.summary} I enjoy translating business questions into structured datasets, meaningful KPIs and useful reporting experiences.</p>
            <p className="muted">Based in {profile.location}, currently working at EY as a {profile.role}.</p>
          </div>
          <div className="focus-card">
            <div className="eyebrow">AREAS OF FOCUS</div>
            <div className="focus-list">
              {focusAreas.map((area) => <span className="chip" key={area}><Sparkles size={13} /> {area}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="container section" id="experience" aria-labelledby="experience-heading">
        <div className="section-head">
          <div>
            <div className="eyebrow">CAREER JOURNEY</div>
            <h2 id="experience-heading">Experience</h2>
            <p className="muted">Professional experience and progression at EY.</p>
          </div>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.id}>
              <h3>{item.role}</h3>
              <div className="meta">{item.company} · {item.period}</div>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section" id="projects" aria-labelledby="projects-heading">
        <div className="section-head">
          <div>
            <div className="eyebrow">SELECTED WORK</div>
            <h2 id="projects-heading">Projects & case studies</h2>
            <p className="muted">Analytics, BI and applied AI concepts from my portfolio.</p>
          </div>
        </div>
        <div className="grid-3">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>

      <section className="container section" id="extras" aria-labelledby="extras-heading">
        <div className="section-head">
          <div>
            <div className="eyebrow">EXTRAS</div>
            <h2 id="extras-heading">Learning & credentials</h2>
            <p className="muted">Selected certification and areas I continue to explore.</p>
          </div>
        </div>
        <div className="extras-grid">
          <article className="extra-card">
            <span className="explore-icon"><Award size={19} /></span>
            <div>
              <div className="eyebrow">DATABRICKS</div>
              <h3>Databricks Certified Generative AI Engineer Associate</h3>
              <p className="muted">Credential earned · Generative AI, LLMs, RAG and model evaluation.</p>
            </div>
          </article>
          <article className="extra-card">
            <span className="explore-icon"><Code2 size={19} /></span>
            <div>
              <div className="eyebrow">PROFESSIONAL FOCUS</div>
              <h3>Always learning, always improving</h3>
              <p className="muted">Exploring practical ways to improve analytics, data quality and decision-support workflows.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="container section" id="blogs" aria-labelledby="blogs-heading">
        <div className="section-head">
          <div>
            <div className="eyebrow">BLOGS & NOTES</div>
            <h2 id="blogs-heading">Ideas in progress</h2>
          </div>
        </div>
        <div className="blog-empty">
          <span className="explore-icon"><BookOpen size={19} /></span>
          <div>
            <h3>Articles coming soon</h3>
            <p className="muted">I’m preparing notes on business intelligence, data quality and applied AI. In the meantime, feel free to <Link className="text-link" href="/#contact">get in touch</Link>.</p>
          </div>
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
          {visibleSkills.map((skill) => {
            const SkillIcon = skillIconByName[skill.name] ?? Code2;
            return (
              <article className="skill-card" key={skill.name}>
                <span className="skill-icon" aria-hidden="true"><SkillIcon size={20} strokeWidth={1.8} /></span>
                <span className="skill-card-label">
                  <strong>{skill.name}</strong>
                  <small>{skill.group}</small>
                </span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="container section" id="contact" aria-labelledby="contact-heading">
        <div className="section-head">
          <div>
            <div className="eyebrow">GET IN TOUCH</div>
            <h2 id="contact-heading">Let’s connect.</h2>
            <p className="muted">Open to conversations about analytics, BI, data and applied AI opportunities.</p>
          </div>
        </div>
        <div className="contact-grid">
          <a className="contact-card" href={`mailto:${profile.email}`}>
            <span className="explore-icon"><Mail size={18} /></span>
            <span><small>Email</small><strong>{profile.email}</strong></span>
            <ArrowUpRight size={16} />
          </a>
          <a className="contact-card" href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className="explore-icon"><Linkedin size={18} /></span>
            <span><small>LinkedIn</small><strong>Connect with me</strong></span>
            <ArrowUpRight size={16} />
          </a>
          <div className="contact-card">
            <span className="explore-icon"><MapPin size={18} /></span>
            <span><small>Location</small><strong>{profile.location}</strong></span>
          </div>
        </div>
      </section>
    </main>
  );
}
