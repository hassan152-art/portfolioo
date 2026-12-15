import { Download } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Timeline from '../components/Timeline';
import { useData } from '../context/DataContext';
import { profile } from '../data/profile';
import usePageTitle from '../usePageTitle';

export default function Experience() {
  const { experiences } = useData();
  usePageTitle('Experience and education');

  return (
    <>
      <PageHeader title="Experience" subtitle="Where I’ve worked, what I did there, and what I’m studying.">
        <a href={profile.cv} download className="btn btn-primary"><Download size={18} /> Download CV</a>
      </PageHeader>
      <div className="container page">
        <section className="side-head">
          <h2>Work</h2>
          <Timeline items={experiences.filter((e) => e.type === 'work')} />
        </section>
        <section className="side-head">
          <h2>Education</h2>
          <Timeline items={experiences.filter((e) => e.type === 'education')} />
        </section>
      </div>
    </>
  );
}
