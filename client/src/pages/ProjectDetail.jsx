import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProjectButtons, projectPath, Shot } from '../components/ProjectCard';
import CodeFigure from '../components/CodeFigure';
import Gallery from '../components/Gallery';
import Reveal from '../components/Reveal';
import TechLogo from '../components/TechLogo';
import Words from '../components/Words';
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
    <article key={project.slug || project._id} className="container page detail">
      <Link to="/projects" className="back"><ArrowLeft size={18} /> All projects</Link>
      <header>
        <div>
          <p className="kind">{project.category}</p>
          <h1><Words text={project.title} /></h1>
          <p className="lead">{project.description}</p>
        </div>
        <div className="card-actions"><ProjectButtons project={project} /></div>
      </header>

      {project.image && <div className="detail-shot"><Shot project={project} eager /></div>}

      <div className="detail-body">
        <div>
          {project.problem && (<><h2>The problem</h2><p>{project.problem}</p></>)}
          {project.details && (<><h2>{project.problem ? 'What I built' : 'Overview'}</h2><p>{project.details}</p></>)}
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

      {project.solved && (
        <Reveal as="section" className="solved">
          <div>
            <p className="kind">The hard part</p>
            <h2>{project.solved.title}</h2>
            <p>{project.solved.text}</p>
          </div>
          <CodeFigure file={project.solved.file} href={project.solved.href} code={project.solved.code} />
        </Reveal>
      )}

      {project.gallery?.length > 0 && (
        <section className="screens">
          <h2>Inside the app</h2>
          <p className="muted">Real screens, filled with sample data.</p>
          <Gallery items={project.gallery} title={project.title} />
        </section>
      )}

      {next !== project && (
        <Link to={projectPath(next)} className="next-link"><span>Next project</span><strong>{next.title} <ArrowRight size={22} /></strong></Link>
      )}
    </article>
  );
}
