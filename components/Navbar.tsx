import Link from "next/link";
const links = [["Home", "/"], ["About", "/about"], ["Projects", "/projects"], ["Experience", "/experience"], ["Certifications", "/certifications"], ["Contact", "/contact"]];
export default function Navbar() {
  return <header className="nav-wrap"><nav className="nav container"><Link className="brand" href="/">SKN<span>.</span></Link><div className="nav-links">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div><Link className="button button-small" href="/resume/Saurabh_Nikumbh_Resume.pdf">Download CV ↗</Link></nav></header>;
}
