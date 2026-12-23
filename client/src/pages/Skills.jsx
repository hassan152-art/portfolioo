import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { projectPath } from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import RequestTrace from '../components/RequestTrace';
import TechLogo from '../components/TechLogo';
import { useData } from '../context/DataContext';
import { groupSkills, jobsUsing, projectsUsing } from '../skills';
import usePageTitle from '../usePageTitle';

// Databases follow Frontend so the two columns come out at similar heights.
const order = ['Frontend', 'Databases', 'Backend', 'Tools'];
const rank = ([group]) => (order.includes(group) ? order.indexOf(group) : order.length);

export default function Skills() {
  const { skills, projects, experiences } = useData();
  usePageTitle('Skills');

  const evidence = (skill) => [
    ...projectsUsing(skill, projects).map((p) => ({ to: projectPath(p), label: p.title })),
    ...jobsUsing(skill, experiences).map((e) => ({ to: '/experience', label: e.organization })),
  ].slice(0, 4);

  return (
    <>
      <PageHeader title="Skills" subtitle="What I work with, and the projects and jobs where I used it." />
      <div className="container page">
        <div className="skill-groups">
          {[...groupSkills(skills)].sort((a, b) => rank(a) - rank(b)).map(([group, items]) => (
            <Reveal as="section" key={group} className="card skill-group">
              <h2>{group}</h2>
              <ul>
                {items.map((s, i) => {
                  const used = evidence(s);
                  return (
                    <li key={s._id} style={{ '--i': i }}>
                      <span className="skill-logo"><TechLogo name={s.name} size={28} /></span>
                      <div>
                        <strong>{s.name}</strong>
                        {used.length > 0 && (
                          <p>{used.map((e, j) => <span key={e.label}>{j > 0 && ', '}<Link to={e.to}>{e.label}</Link></span>)}</p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>

        <section className="trace-section">
          <h2>Full-stack, shown on this site</h2>
          <p className="muted">Follow one contact message from the form to my inbox.</p>
          <RequestTrace />
        </section>
      </div>
    </>
  );
}
