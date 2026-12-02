import { ArrowUpRight, MapPin } from 'lucide-react';

export default function ProjectCard({ project }) {
  return <article className="portfolio-card">
    <div className="portfolio-image">{project.cover ? <img src={project.cover} alt={`${project.title} project`}/> : <div className="portfolio-image-empty" aria-label="Project image coming soon"/>}<span>{project.category}</span></div>
    <div className="portfolio-copy"><div className="portfolio-meta">{project.location && <span><MapPin size={13}/>{project.location}</span>}{project.year && <span>{project.year}</span>}</div><h3>{project.title}</h3><p>{project.summary}</p>{project.images?.length > 0 && <div className="portfolio-thumbnails">{project.images.slice(0, 3).map((image, index)=><img src={image} alt={`${project.title}, additional photo ${index + 1}`} key={image}/>)}{project.images.length > 3 && <span>+{project.images.length - 3}</span>}</div>}</div>
  </article>;
}
