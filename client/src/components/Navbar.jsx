import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { token } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  // The highlight slides to the current page's link.
  const linksRef = useRef(null);
  const [pill, setPill] = useState(null);
  useLayoutEffect(() => {
    const nav = linksRef.current;
    const measure = () => {
      const a = nav.querySelector('.active');
      setPill(a?.offsetWidth ? { width: a.offsetWidth, translate: `${a.offsetLeft}px` } : null);
    };
    measure();
    if (!('ResizeObserver' in window)) return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(nav);
    return () => ro.disconnect();
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const action = token ? { to: '/admin', label: 'Dashboard' } : { to: '/contact', label: 'Hire me' };

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="wordmark" aria-label="Hassan Ahmed Siddiqui, home">
          <img src="/favicon.svg" width="34" height="34" alt="" />
          Hassan Siddiqui
        </Link>

        <nav ref={linksRef} className="nav-links" aria-label="Main">
          {pill && <span className="nav-pill" style={pill} aria-hidden="true" />}
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button type="button" className="nav-icon" onClick={toggleTheme} aria-label={`Switch to ${nextTheme} theme`} title={`Switch to ${nextTheme} theme`}>
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link to={action.to} className="btn btn-primary btn-sm nav-cta">{action.label}</Link>
          <button type="button" className="nav-icon menu-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Main">
          <div className="container">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}>{l.label}</NavLink>
            ))}
            {token && <NavLink to="/admin">Dashboard</NavLink>}
          </div>
        </nav>
      )}
    </header>
  );
}
