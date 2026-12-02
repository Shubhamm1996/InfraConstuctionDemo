import { useState } from 'react';
import { ArrowUpRight, FolderOpen } from 'lucide-react';
import ProjectCard from '../components/projects/ProjectCard.jsx';
import { projectCategories, projects } from '../data/projects.js';

export default function ProjectsPage() {
  const [category, setCategory] = useState('All');
  const visibleProjects = category === 'All' ? projects : projects.filter(project => project.category === category);
  const filters = ['All', ...projectCategories];

  return <>
    <section className="portfolio-hero"><div className="section-kicker">OUR PORTFOLIO</div><h1>Projects built<br/><em>with purpose.</em></h1><p>Explore completed construction, infrastructure, planning and interior work.</p><a className="button dark" href="/#contact">Discuss your project <ArrowUpRight size={17}/></a></section>
    <section className="portfolio-section section">
      <div className="portfolio-toolbar"><div><div className="section-kicker">BROWSE OUR WORK</div><h2>By <em>category.</em></h2></div><div className="portfolio-filters" role="group" aria-label="Filter projects by category">{filters.map(item=><button className={category === item ? 'portfolio-filter active' : 'portfolio-filter'} key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item}>{item}<span>{item === 'All' ? projects.length : projects.filter(project => project.category === item).length}</span></button>)}</div></div>
      {visibleProjects.length ? <div className="portfolio-grid">{visibleProjects.map(project=><ProjectCard project={project} key={project.id}/>)}</div> : <div className="projects-empty"><span className="empty-icon"><FolderOpen size={25}/></span><div><h3>{category === 'All' ? 'Your project gallery is ready to grow.' : `No ${category.toLowerCase()} projects added yet.`}</h3><p>As you complete work, add a project entry with its category and photos. It will appear here and on the homepage automatically.</p><a className="under-link" href="/#contact">Talk about your next project <ArrowUpRight size={16}/></a></div></div>}
    </section>
  </>;
}
