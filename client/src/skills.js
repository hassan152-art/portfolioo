// "React.js" -> "react", "Node.js & Express" -> ["node", "express"], "CSS3" -> "css"
const terms = (name) =>
  name
    .toLowerCase()
    .split(/[&/,]| and /)
    .map((t) => t.replace(/\(.*?\)|\.js\b| authentication|[0-9]/g, '').trim())
    .filter(Boolean);

export const groupSkills = (skills) => {
  const groups = new Map();
  skills.forEach((s) => groups.set(s.category, [...(groups.get(s.category) || []), s]));
  // Front end first, tools last, whatever order the API returns them in.
  const rank = (c) => (/^front/i.test(c) ? 0 : /^back/i.test(c) ? 1 : /^data/i.test(c) ? 2 : 3);
  return [...groups].sort(([a], [b]) => rank(a) - rank(b));
};

const escapeRegExp = (t) => t.replace(/[.*+?^${}()|[\]\\#]/g, '\\$&');

// Jobs whose description names the skill, e.g. PHP at Digitemb.
export const jobsUsing = (skill, experiences) => {
  const patterns = terms(skill.name).map((t) => new RegExp(`(^|[^a-z])${escapeRegExp(t)}([^a-z]|$)`));
  return experiences.filter((e) => {
    const text = [e.description, ...(e.bullets || [])].join(' ').toLowerCase().replace(/\.js\b/g, '');
    return e.type === 'work' && patterns.some((p) => p.test(text));
  });
};

export const projectsUsing = (skill, projects) => {
  const wanted = terms(skill.name);
  return projects.filter((p) => p.tags?.some((t) => terms(t).some((x) => wanted.includes(x))));
};

// Logos in public/tech, matched against the skill or tag name.
const logos = [
  ['typescript', 'typescript'], ['javascript', 'javascript'], ['react', 'react'], ['html', 'html5'],
  ['tailwind', 'tailwindcss'], ['css', 'css3'], ['bootstrap', 'bootstrap'], ['jquery', 'jquery'],
  ['framer', 'framermotion'], ['node', 'nodejs'], ['express', 'express'], ['php', 'php'], ['c#', 'csharp'],
  ['mongo', 'mongodb'], ['mysql', 'mysql'], ['sql server', 'microsoftsqlserver'], ['github', 'github'], ['git', 'git'],
  ['vite', 'vitejs'], ['postman', 'postman'], ['vercel', 'vercel'],
];
// Black marks that need inverting on a dark background.
const mono = ['express', 'github', 'vercel', 'framermotion'];
// Deep colours that need lifting on a dark background.
const dark = ['mysql', 'jquery', 'microsoftsqlserver', 'php'];

export const logoFor = (name) => {
  const hit = logos.find(([key]) => name.toLowerCase().includes(key));
  return hit && { src: `/tech/${hit[1]}.svg`, mono: mono.includes(hit[1]), dark: dark.includes(hit[1]) };
};
