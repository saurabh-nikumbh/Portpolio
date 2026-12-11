import { projects } from "@/data/portfolio";
import Link from "next/link";
import { notFound } from "next/navigation";
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export default async function ProjectDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(x=>x.slug===slug);if(!p)notFound();return <main className="container page"><div className="content-narrow"><div className="eyebrow">{p.category}</div><h1 className="page-title">{p.title}</h1><p className="lead">{p.summary}</p><div className="panel" style={{padding:24,marginTop:24}}><h2>Overview</h2><p className="muted">{p.description}</p><h3>Technology</h3><div className="skill-grid">{p.technologies.map(t=><span className="chip" key={t}>{t}</span>)}</div></div><p style={{marginTop:25}}><Link className="text-link" href="/projects">← Back to projects</Link></p></div></main>}
