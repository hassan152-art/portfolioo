import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { FeatureCard, projectPath } from '../components/ProjectCard';
import HeroShowcase from '../components/HeroShowcase';
import Reveal from '../components/Reveal';
import Services from '../components/Services';
import Social from '../components/Social';
import TechLogo from '../components/TechLogo';
import Timeline from '../components/Timeline';
import Words from '../components/Words';
import { useData } from '../context/DataContext';
import { profile } from '../data/profile';
import { logoFor } from '../skills';
import usePageTitle from '../usePageTitle';

export default function Home() {
  const { projects, skills, experiences } = useData();
  usePageTitle();

  const featured = projects.filter((p) => p.featured && p.image).slice(0, 4);
  const facts = [
    { value: '1+ year', label: 'Professional experience' },
    { value: `${projects.length} projects`, label: 'Web apps, sites and systems' },
    { value: 'Full-stack', label: 'Front end, API and database' },
    { value: 'Immediate', label: 'Available to start' },
  ];

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <p className="status"><span aria-hidden="true" /> Available for work</p>
            <h1><Words text="Hi, I’m Hassan Ahmed Siddiqui" /></h1>
            <p className="role">Full-Stack Web Developer</p>
            <p className="intro">
              I build complete web applications: React interfaces, secure APIs and the databases behind them.
              Based in Karachi, open to remote, hybrid and onsite work.
            </p>
            <div className="actions">
              <Link to="/contact" className="btn btn-primary">Hire me <ArrowRight size={18} /></Link>
              <a href={profile.cv} download className="btn btn-outline"><Download size={18} /> Download CV</a>
            </div>
            <Social />
          </div>

          <HeroShowcase />
        </div>

        <div className="container">
          <dl className="facts-bar">
            {facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <h2>What I do</h2>
              <p>I can take a project from first idea to live site, or join your team on one part of it.</p>
            </div>
          </Reveal>
          <Services />
        </div>
      </section>

      <section className="section container">
        <Reveal className="section-head">
          <div>
            <h2>Featured projects</h2>
            <p>Open the live demo or the source code, or read how each one was built.</p>
          </div>
          <Link to="/projects" className="text-link">All projects <ArrowRight size={17} /></Link>
        </Reveal>
        <div className="features">
          {featured.map((p) => <Reveal key={p.slug || p._id}><FeatureCard project={p} /></Reveal>)}
        </div>
      </section>

      <section className="section container problems-section">
        <Reveal className="section-head">
          <div>
            <h2>Problems I’ve solved</h2>
            <p>Each one opens a case study with the reasoning and the code behind it.</p>
          </div>
        </Reveal>
        <Reveal as="ul" className="problems">
          {projects.filter((p) => p.solved).slice(0, 6).map((p, i) => (
            <li key={p.slug || p._id} style={{ '--i': i }}>
              <Link to={projectPath(p)}>
                <span>{p.title}</span>
                <strong>{p.solved.title}</strong>
                <p>{p.solved.summary}</p>
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </Reveal>
      </section>

      <section className="section section-soft">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <h2>Technologies</h2>
              <p>The languages, frameworks and tools I work with.</p>
            </div>
            <Link to="/skills" className="text-link">Skills in detail <ArrowRight size={17} /></Link>
          </Reveal>
          <Reveal as="ul" className="tech-grid">
            {skills.filter((s) => logoFor(s.name)).map((s, i) => (
              <li key={s._id} style={{ '--i': i }}><TechLogo name={s.name} size={36} /><span>{s.name}</span></li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section container">
        <div className="two-col">
          <div>
            <h2>Experience</h2>
            <Timeline compact items={experiences.filter((e) => e.type === 'work')} />
          </div>
          <div>
            <h2>Education</h2>
            <Timeline compact items={experiences.filter((e) => e.type === 'education')} />
          </div>
        </div>
        <Link to="/experience" className="text-link">Full experience and responsibilities <ArrowRight size={17} /></Link>
      </section>
    </>
  );
}
