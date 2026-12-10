import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <p>Building clarity through data, insight and impact.</p>
        </div>
        <div className="footer-socials" aria-label="Social profiles">
          <a className="icon-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={15} />
          </a>
          <a className="icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={15} />
          </a>
          <a className="icon-button" href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
