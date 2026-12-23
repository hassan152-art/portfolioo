import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { assetUrl } from '../api';
import Reveal from './Reveal';
import TechLogo from './TechLogo';

export const projectPath = (p) => `/projects/${p.slug || p._id}`;

// Screenshots bundled with the site live in /work; anything else comes from the API.
const srcOf = (image) => (image?.startsWith('/work/') ? image : assetUrl(image));

export function Shot({ project, eager = false }) {
  const [failed, setFailed] = useState(false);
  if (!project.image || failed) {
    // No screenshot: show what it is built with instead.
    return (
      <div className="shot shot-empty" aria-hidden="true">
        {(project.tags || []).slice(0, 4).map((t) => <TechLogo key={t} name={t} size={44} />)}
      </div>
    );
  }
  return (
    <img
      className="shot"
      src={srcOf(project.image)}
      alt={`Screenshot of ${project.title}`}
      width="1600"
      height="1000"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
    />
  );
}

export function Tags({ tags }) {
  if (!tags?.length) return null;
  return <ul className="tags">{tags.map((t) => <li key={t}>{t}</li>)}</ul>;
}

export function ProjectButtons({ project }) {
  return (
    <>
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm" aria-label={`Open ${project.title} live demo`}>
          <ExternalLink size={17} /> Live demo
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm" aria-label={`${project.title} source code on GitHub`}>
          <Github size={17} /> Code
        </a>
      )}
    </>
  );
}

// Wide card for the home page: text on one side, screenshot on the other.
export function FeatureCard({ project }) {
  return (
    <article className="feature">
      <div className="feature-text">
        <p className="kind">{project.category}</p>
        <h3><Link to={projectPath(project)}>{project.title}</Link></h3>
        <p>{project.description}</p>
        {project.highlights?.length > 0 && (
          <ul className="ticks">{project.highlights.slice(0, 2).map((h) => <li key={h}>{h}</li>)}</ul>
        )}
        <Tags tags={project.tags?.slice(0, 5)} />
        <div className="card-actions">
          <ProjectButtons project={project} />
          <Link to={projectPath(project)} className="text-link">{project.solved ? 'Case study' : 'Details'} <ArrowRight size={17} /></Link>
        </div>
      </div>
      <Link to={projectPath(project)} className="feature-shot" tabIndex={-1} aria-hidden="true"><Shot project={project} /></Link>
    </article>
  );
}

export default function ProjectCard({ project, delay }) {
  return (
    <Reveal as="article" className="card project" delay={delay}>
      <Link to={projectPath(project)} className="project-shot" tabIndex={-1} aria-hidden="true"><Shot project={project} /></Link>
      <div className="project-text">
        <p className="kind">{project.category}</p>
        <h3><Link to={projectPath(project)}>{project.title}</Link></h3>
        <p>{project.description}</p>
        <Tags tags={project.tags?.slice(0, 4)} />
        <div className="card-actions">
          <ProjectButtons project={project} />
          <Link to={projectPath(project)} className="text-link">{project.solved ? 'Case study' : 'Details'} <ArrowRight size={17} /></Link>
        </div>
      </div>
    </Reveal>
  );
}
