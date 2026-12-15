export default function PageHeader({ title, subtitle, children }) {
  return (
    <header className="page-header">
      <div className="container">
        <div>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}
