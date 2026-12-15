import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProjectButtons, projectPath, Shot } from '../components/ProjectCard';
import TechLogo from '../components/TechLogo';
import { useData } from '../context/DataContext';
import NotFound from './NotFound';
import usePageTitle from '../usePageTitle';

export default function ProjectDetail() {
  const { id } = useParams();
  const { projects, loading } = useData();
  const index = projects.findIndex((p) => p.slug === id || p._id === id);
  const project = projects[index];
  usePageTitle(project?.title);

  if (!project) return loading ? <div className="container page" /> : <NotFound />;

  const next = projects[(index + 1) % projects.length];

  return (
    <article className="container page detail">
      <Link to="/projects" className="back"><ArrowLeft size={18} /> All projects</Link>
      <header>
        <div>
          <p className="kind">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="lead">{project.description}</p>
        </div>
        <div className="card-actions"><ProjectButtons project={project} /></div>
      </header>

      {project.image && <div className="detail-shot"><Shot key={project._id} project={project} eager /></div>}

      <div className="detail-body">
        <div>
          {project.details && (<><h2>Overview</h2><p>{project.details}</p></>)}
          {project.highlights?.length > 0 && (
            <>
              <h2>Key features</h2>
              <ul className="ticks">{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </>
          )}
        </div>
        {project.tags?.length > 0 && (
          <aside className="card built-with">
            <h2>Built with</h2>
            <ul>{project.tags.map((t) => <li key={t}><TechLogo name={t} size={24} /> {t}</li>)}</ul>
          </aside>
        )}
      </div>

      {next !== project && (
        <Link to={projectPath(next)} className="next-link"><span>Next project</span><strong>{next.title} <ArrowRight size={22} /></strong></Link>
      )}
    </article>
  );
}
