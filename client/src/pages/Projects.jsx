import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';
import { useData } from '../context/DataContext';
import usePageTitle from '../usePageTitle';

export default function Projects() {
  const { projects } = useData();
  usePageTitle('Projects');

  return (
    <>
      <PageHeader title="Projects" subtitle="Full-stack platforms, business software and websites I have built." />
      <div className="container page">
        <div className="projects">
          {projects.map((p) => <ProjectCard key={p._id} project={p} />)}
        </div>
      </div>
    </>
  );
}
