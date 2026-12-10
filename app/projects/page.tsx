import { projects } from "@/data/portfolio";
import ProjectCard from "@/components/ProjectCard";
export default function Projects(){return <main className="container page"><div className="eyebrow">PORTFOLIO</div><h1 className="page-title">Projects & case studies</h1><p className="muted">A collection of analytics, BI and applied AI work. Replace the sample concepts with verified project details.</p><div className="grid-3" style={{marginTop:30}}>{projects.map(p=><ProjectCard key={p.id} project={p}/>)}</div></main>}
