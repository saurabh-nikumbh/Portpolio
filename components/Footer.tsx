import { profile } from "@/data/portfolio";
export default function Footer() { return <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} {profile.name}</span><span>Built around data, insight & impact.</span></div></footer>; }
