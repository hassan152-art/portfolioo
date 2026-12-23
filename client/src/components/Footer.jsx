import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { profile } from '../data/profile';
import CopyButton from './CopyButton';
import Reveal from './Reveal';
import Social, { WhatsApp } from './Social';

export default function Footer() {
  const { pathname } = useLocation();
  const showCta = pathname !== '/contact' && !pathname.startsWith('/admin');

  return (
    <footer className="footer">
      {showCta && (
        <div className="container">
          <Reveal className="cta">
            <div>
              <h2>Let’s work together</h2>
              <p>Hiring for your team, or have a project in mind? I’m available now.</p>
              <div className="cta-email">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <CopyButton text={profile.email} label="Copy email address" />
              </div>
            </div>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-white">Send a message <ArrowRight size={18} /></Link>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="btn btn-glass"><WhatsApp size={18} /> WhatsApp</a>
            </div>
          </Reveal>
        </div>
      )}
      <div className="container footer-base">
        <div>
          <strong>{profile.name}</strong>
          <span>© {new Date().getFullYear()}, {profile.location}</span>
        </div>
        <nav aria-label="Footer">
          <Link to="/projects">Projects</Link>
          <Link to="/experience">Experience</Link>
          <Link to="/contact">Contact</Link>
          <a href={profile.cv} download>Download CV</a>
        </nav>
        <Social />
      </div>
    </footer>
  );
}
