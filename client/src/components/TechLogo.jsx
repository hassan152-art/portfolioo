import { Braces, Code2, KeyRound, Smartphone } from 'lucide-react';
import { logoFor } from '../skills';

// Skills that are techniques rather than products get a plain icon.
const iconFor = (name) => {
  if (/jwt|auth/i.test(name)) return KeyRound;
  if (/api/i.test(name)) return Braces;
  if (/pwa/i.test(name)) return Smartphone;
  return Code2;
};

export default function TechLogo({ name, size = 28 }) {
  const logo = logoFor(name);
  if (!logo) {
    const Icon = iconFor(name);
    return <Icon size={size * 0.85} className="tech-icon" aria-hidden="true" />;
  }
  return <img src={logo.src} alt="" width={size} height={size} loading="lazy" className={logo.mono ? 'logo-mono' : logo.dark ? 'logo-dark' : undefined} />;
}
