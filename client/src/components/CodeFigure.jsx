// A dark code panel with its file name on top. `href` links the name to the source on GitHub.
export default function CodeFigure({ file, href, code }) {
  return (
    <figure className="code">
      <figcaption>
        <span>{file}</span>
        {href && <a href={href} target="_blank" rel="noreferrer">Open on GitHub</a>}
      </figcaption>
      <pre tabIndex={0}><code>{code}</code></pre>
    </figure>
  );
}
