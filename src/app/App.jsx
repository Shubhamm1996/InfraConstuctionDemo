import { useEffect, useState } from 'react';
import SiteHeader from '../components/layout/SiteHeader.jsx';
import SiteFooter from '../components/layout/SiteFooter.jsx';
import HomePage from '../pages/HomePage.jsx';
import ConstructionPage from '../pages/ConstructionPage.jsx';
import InfrastructurePage from '../pages/InfrastructurePage.jsx';
import PlanningDesignPage from '../pages/PlanningDesignPage.jsx';
import InteriorWorksPage from '../pages/InteriorWorksPage.jsx';
import ProjectsPage from '../pages/ProjectsPage.jsx';

const pages = {
  '/': HomePage,
  '/construction': ConstructionPage,
  '/infrastructure': InfrastructurePage,
  '/planning-design': PlanningDesignPage,
  '/interior-works': InteriorWorksPage,
  '/projects': ProjectsPage
};

export default function App() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/$/, '') || '/');
  useEffect(() => {
    const syncPath = () => setPath(window.location.pathname.replace(/\/$/, '') || '/');
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);
  const Page = pages[path] || HomePage;

  return <><SiteHeader/><main key={path} className="page-enter"><Page/></main><SiteFooter/><a className="whatsapp-float" href="https://wa.me/919XXXXXXXXX" target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry"><span>↗</span></a></>;
}
