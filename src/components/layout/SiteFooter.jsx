import mahajanLogo from '../../assets/images/MahajanLogo.png';

export default function SiteFooter() {
  return <footer className="footer"><a className="brand" href="/"><img className="brand-logo" src={mahajanLogo} alt=""/><span><b>MAHAJAN</b><small>INFRA & DEVELOPERS</small></span></a><p>Building Trust. Creating Landmarks.</p><span>© {new Date().getFullYear()} Mahajan Infra & Developers</span></footer>;
}
