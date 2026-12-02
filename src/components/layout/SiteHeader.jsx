import { useState } from 'react';
import { ArrowUpRight, Menu, X, ChevronDown } from 'lucide-react';
import mahajanLogo from '../../assets/images/MahajanLogo.png';

const serviceLinks = [
  ['Construction', '/construction'],
  ['Infrastructure', '/infrastructure'],
  ['Planning & Design', '/planning-design'],
  ['Interior Works', '/interior-works']
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);
  return <header className="header">
    <a className="brand" href="/" onClick={close}><img className="brand-logo" src={mahajanLogo} alt=""/><span><b>MAHAJAN</b><small>INFRA & DEVELOPERS</small></span></a>
    <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>{menuOpen ? <X/> : <Menu/>}</button>
    <nav className={menuOpen ? 'nav open' : 'nav'}>
      <a href="/" onClick={close}>Home</a>
      <div className="nav-services"><a className="nav-service-label" href="/#services" onClick={close}>Services <ChevronDown size={13}/></a><div className="nav-dropdown">{serviceLinks.map(([label, url]) => <a href={url} key={url} onClick={close}>{label}<ArrowUpRight size={14}/></a>)}</div></div>
      <a href="/#about" onClick={close}>About</a><a href="/projects" onClick={close}>Projects</a>
      <a className="nav-cta" href="/#contact" onClick={close}>Get a quote <ArrowUpRight size={16}/></a>
    </nav>
  </header>;
}
