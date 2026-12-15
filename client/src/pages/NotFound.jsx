import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import usePageTitle from '../usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <PageHeader title="Page not found" subtitle="The link may be old, or the address has a typo.">
      <Link to="/" className="btn btn-primary">Go to the home page</Link>
    </PageHeader>
  );
}
