import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../api';
import { caseStudies } from '../data/caseStudies';
import { fallbackExperiences, fallbackProjects, fallbackSkills } from '../data/fallback';

const DataContext = createContext(null);
export const useData = () => useContext(DataContext);

// The built-in content was last rewritten on this date. Database records saved before it are
// older drafts of the same content and are skipped. Anything edited or added in the admin panel
// since then is shown as saved: it replaces the matching built-in entry, or joins the list.
const CONTENT_DATE = Date.parse('2026-12-22T00:00:00Z');

const merge = (records, builtIn, isSame) => {
  if (!Array.isArray(records)) return builtIn;
  const list = [...builtIn];
  records
    .filter((r) => Date.parse(r.updatedAt || '') >= CONTENT_DATE)
    .forEach((r) => {
      const i = list.findIndex((b) => isSame(r, b));
      // The database has no slug, category, highlights or bundled screenshot, so those carry over.
      if (i < 0) list.push(r);
      else list[i] = { ...list[i], ...r, image: r.image || list[i].image };
    });
  return list.sort((x, y) => (x.order ?? 0) - (y.order ?? 0));
};

const address = (url) => {
  try {
    const { host, pathname } = new URL(url);
    return host + pathname.replace(/\/+$/, '');
  } catch {
    return '';
  }
};
const startsAlike = (a = '', b = '') => a.toLowerCase().includes(b.toLowerCase().split(/[ ,]/)[0]);

const sameProject = (r, b) =>
  (r.liveUrl && address(r.liveUrl) === address(b.liveUrl)) || r.title?.toLowerCase().includes(b.title.toLowerCase());
const sameSkill = (r, b) => r.name?.toLowerCase() === b.name.toLowerCase();
const sameExperience = (r, b) => r.type === b.type && startsAlike(r.organization, b.organization);

const withCaseStudy = (projects) => projects.map((p) => ({ ...p, ...caseStudies[p.slug] }));

// The built-in content renders straight away, then live data takes over when it arrives.
const initial = {
  projects: withCaseStudy(fallbackProjects),
  skills: fallbackSkills,
  experiences: fallbackExperiences,
  loading: true,
};

export function DataProvider({ children }) {
  const [state, setState] = useState(initial);

  const refresh = useCallback(async () => {
    try {
      const [projects, skills, experiences] = await Promise.all([
        api.list('projects'),
        api.list('skills'),
        api.list('experiences'),
      ]);
      setState({
        projects: withCaseStudy(merge(projects, fallbackProjects, sameProject)),
        skills: merge(skills, fallbackSkills, sameSkill),
        experiences: merge(experiences, fallbackExperiences, sameExperience),
        loading: false,
      });
    } catch {
      setState({ ...initial, loading: false });
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return <DataContext.Provider value={{ ...state, refresh }}>{children}</DataContext.Provider>;
}
