import { createContext, useContext, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { canTransition } from '../motion';

const ThemeContext = createContext(null);
const STORAGE_KEY = 'portfolio-theme-v5';

// The new theme spreads out from the button in a circle.
function spread(button, change) {
  const root = document.documentElement;
  const r = button.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  root.classList.add('theme-switch');
  const transition = document.startViewTransition(change);
  transition.ready
    .then(() => root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
      { duration: 600, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
    ))
    .catch(() => {});
  transition.finished.finally(() => root.classList.remove('theme-switch'));
}

export function ThemeProvider({ children }) {
  // index.html sets data-theme before React loads (saved choice, else light).
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = (e) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    if (canTransition()) spread(e.currentTarget, () => {
      document.documentElement.setAttribute('data-theme', next);
      flushSync(() => setTheme(next));
    });
    else setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode: the choice lasts for this visit only */
    }
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
