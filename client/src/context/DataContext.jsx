import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../api';
import { fallbackExperiences, fallbackProjects, fallbackSkills } from '../data/fallback';

const DataContext = createContext(null);
export const useData = () => useContext(DataContext);

const hostOf = (url) => {
  try {
    return new URL(url).host + new URL(url).pathname.replace(/\/+$/, '');
  } catch {
    return '';
  }
};

// Database records have no slug, category, highlights or bundled screenshot.
// Match them to the built-in entry so they still get one.
const enrich = (p) => {
  const match = fallbackProjects.find(
    (f) =>
      (p.liveUrl && hostOf(p.liveUrl) === hostOf(f.liveUrl)) ||
      p.title?.toLowerCase().includes(f.title.toLowerCase())
  );
  if (!match) return p;
  return {
    ...p,
    slug: match.slug,
    category: p.category || match.category,
    highlights: p.highlights?.length ? p.highlights : match.highlights,
    image: p.image || match.image,
  };
};

// The built-in content renders straight away, then live data takes over when it arrives.
const initial = {
  projects: fallbackProjects,
  skills: fallbackSkills,
  experiences: fallbackExperiences,
  loading: true,
};

const orFallback = (list, fallback) => (Array.isArray(list) && list.length ? list : fallback);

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
        projects: orFallback(projects, fallbackProjects).map(enrich),
        skills: orFallback(skills, fallbackSkills),
        experiences: orFallback(experiences, fallbackExperiences),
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
