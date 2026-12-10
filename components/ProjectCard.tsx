import type { Project } from "@/types/database";
import Link from "next/link";
export default function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card"><div className="project-art"><span className="art-label">{project.category}</span><div className="mini-bars"><i/><i/><i/><i/><i/><i/></div></div><div className="project-body"><div className="eyebrow">{project.category}</div><h3>{project.title}</h3><p>{project.summary}</p><div className="tags">{project.technologies.map(t => <span key={t}>{t}</span>)}</div><Link className="text-link" href={`/projects/${project.slug}`}>View case study ↗</Link></div></article>;
}
