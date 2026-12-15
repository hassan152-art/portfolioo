import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { FeatureCard } from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import Services from '../components/Services';
import Social from '../components/Social';
import TechLogo from '../components/TechLogo';
import Timeline from '../components/Timeline';
import { useData } from '../context/DataContext';
import { profile } from '../data/profile';
import { logoFor } from '../skills';
import usePageTitle from '../usePageTitle';

// The hero's code card. Each line is a list of [token type, text] pairs.
const K = (t) => <span className="t-k">{t}</span>;
const P = (t) => <span className="t-p">{t}</span>;
const Q = (t) => <span className="t-s">'{t}'</span>;
const code = [
  <>{K('const')} developer = {'{'}</>,
  <>  {P('name')}: {Q('Hassan Ahmed Siddiqui')},</>,
  <>  {P('role')}: {Q('Full-Stack Developer')},</>,
  <>  {P('city')}: {Q('Karachi, Pakistan')},</>,
  <>  {P('stack')}: [{Q('React')}, {Q('Node.js')},</>,
  <>          {Q('Express')}, {Q('MongoDB')}],</>,
  <>  {P('experience')}: {Q('1+ year')},</>,
  <>  {P('availableNow')}: {K('true')},</>,
  <>{'};'}</>,
];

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
            <h1>Hi, I’m Hassan Ahmed Siddiqui</h1>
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

          <div className="showcase">
            <figure className="editor" aria-label="A short profile written as JavaScript">
              <div className="editor-bar"><span className="dots" aria-hidden="true" /><span>hassan.js</span></div>
              <pre><code>{code.map((line, i) => <span key={i} className="ln">{line}</span>)}</code></pre>
            </figure>
            <div className="avatar-card">
              <span className="avatar" aria-hidden="true">HS</span>
              <div><strong>Hassan Siddiqui</strong><span><i aria-hidden="true" /> Open to work</span></div>
            </div>
            {['React', 'Node.js', 'MongoDB'].map((t, i) => (
              <span key={t} className={`chip chip-${i + 1}`} title={t}><TechLogo name={t} size={34} /></span>
            ))}
          </div>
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
            <p>Live applications you can open and try, with the source code where it is public.</p>
          </div>
          <Link to="/projects" className="text-link">All projects <ArrowRight size={17} /></Link>
        </Reveal>
        <div className="features">
          {featured.map((p) => <Reveal key={p._id}><FeatureCard project={p} /></Reveal>)}
        </div>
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
            {skills.filter((s) => logoFor(s.name)).map((s) => (
              <li key={s._id}><TechLogo name={s.name} size={36} /><span>{s.name}</span></li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section container">
        <div className="two-col">
          <Reveal>
            <h2>Experience</h2>
            <Timeline compact items={experiences.filter((e) => e.type === 'work')} />
          </Reveal>
          <Reveal delay={90}>
            <h2>Education</h2>
            <Timeline compact items={experiences.filter((e) => e.type === 'education')} />
          </Reveal>
        </div>
        <Link to="/experience" className="text-link">Full experience and responsibilities <ArrowRight size={17} /></Link>
      </section>
    </>
  );
}
