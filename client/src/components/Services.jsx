import { Database, LayoutDashboard, MonitorSmartphone, Rocket, ServerCog, Wrench } from 'lucide-react';
import { profile } from '../data/profile';
import Reveal from './Reveal';

const icons = { MonitorSmartphone, ServerCog, Database, LayoutDashboard, Wrench, Rocket };

export default function Services() {
  return (
    <div className="services">
      {profile.services.map((s, i) => {
        const Icon = icons[s.icon];
        return (
          <Reveal key={s.title} className="card service" delay={(i % 3) * 70}>
            <span className="icon-box"><Icon size={24} /></span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </Reveal>
        );
      })}
    </div>
  );
}
