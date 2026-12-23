import Words from './Words';

export default function PageHeader({ title, subtitle, children }) {
  return (
    <header className="page-header">
      <div className="container">
        <div>
          <h1><Words text={title} /></h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}
