import { Clock, Languages, MapPin, BriefcaseBusiness } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Services from '../components/Services';
import { profile } from '../data/profile';
import usePageTitle from '../usePageTitle';

const icons = [MapPin, Clock, BriefcaseBusiness, Languages];

export default function About() {
  usePageTitle('About');

  return (
    <>
      <PageHeader title="About me" subtitle="Full-stack web developer based in Karachi, Pakistan." />
      <div className="container page">
        <div className="about">
          <div className="prose">{profile.about.map((p) => <p key={p}>{p}</p>)}</div>
          <dl className="card about-facts">
            {profile.facts.map((f, i) => {
              const Icon = icons[i];
              return <div key={f.label}><Icon size={22} aria-hidden="true" /><dt>{f.label}</dt><dd>{f.value}</dd></div>;
            })}
          </dl>
        </div>

        <h2 className="block-title">How I work</h2>
        <Reveal as="ol" className="steps">
          {profile.approach.map((a, i) => <li key={a.title} style={{ '--i': i }}><h3>{a.title}</h3><p>{a.desc}</p></li>)}
        </Reveal>

        <h2 className="block-title">What I do</h2>
        <Services />
      </div>
    </>
  );
}
