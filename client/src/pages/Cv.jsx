import { profile } from '../data/profile';
import { fallbackExperiences, fallbackProjects, fallbackSkills } from '../data/fallback';
import { groupSkills } from '../skills';
import usePageTitle from '../usePageTitle';

// Source of public/Hassan-Ahmed-Siddiqui-CV.pdf. After changing the content,
// open /cv, print to PDF (A4, no headers or footers) and replace that file.
const bare = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

function Entry({ item }) {
  return (
    <div className="cv-entry">
      <div className="cv-entry-head">
        <h3>{item.title}, {item.organization}</h3>
        <span>{item.period}</span>
      </div>
      {item.description && <p>{item.description}</p>}
      {item.bullets.length > 0 && <ul>{item.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
    </div>
  );
}

export default function Cv() {
  usePageTitle('CV');
  const of = (type) => fallbackExperiences.filter((e) => e.type === type);

  return (
    <div className="container page cv-page">
      <div className="actions cv-actions">
        <a href={profile.cv} download className="btn btn-primary">Download PDF</a>
      </div>
      <article className="cv">
        <header>
          <h1>{profile.name}</h1>
          <p className="cv-title">{profile.title}</p>
          <p className="cv-contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>{profile.phone}</span>
            <span>{profile.location}</span>
            <a href={profile.github}>{bare(profile.github)}</a>
          </p>
        </header>

        <section><p>{profile.summary} Available immediately for full-time, contract or remote work.</p></section>

        <section>
          <h2>Experience</h2>
          {of('work').map((e) => <Entry key={e._id} item={e} />)}
        </section>

        <section>
          <h2>Projects</h2>
          {fallbackProjects.filter((p) => p.featured).map((p) => (
            <div key={p._id} className="cv-entry">
              <div className="cv-entry-head">
                <h3>{p.title}</h3>
                <a href={p.liveUrl || p.githubUrl}>{bare(p.liveUrl || p.githubUrl)}</a>
              </div>
              <p>{p.description} {p.highlights[0]}.</p>
              <p className="cv-stack">{p.tags.join(', ')}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Skills</h2>
          <dl>
            {groupSkills(fallbackSkills).map(([g, items]) => (
              <div key={g}><dt>{g}</dt><dd>{items.map((s) => s.name).join(', ')}</dd></div>
            ))}
            <div><dt>Languages</dt><dd>English, Urdu</dd></div>
          </dl>
        </section>

        <section>
          <h2>Education</h2>
          {of('education').map((e) => <Entry key={e._id} item={e} />)}
        </section>
      </article>
    </div>
  );
}
