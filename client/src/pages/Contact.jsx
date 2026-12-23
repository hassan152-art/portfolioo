import { useState } from 'react';
import { Github, Mail, MapPin, Phone } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CopyButton from '../components/CopyButton';
import { WhatsApp } from '../components/Social';
import { api } from '../api';
import { profile } from '../data/profile';
import usePageTitle from '../usePageTitle';

const reasons = ['Full-time role', 'Contract or freelance project', 'Fix or improve an existing site', 'Something else'];
const empty = { name: '', email: '', reason: reasons[0], message: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: 'idle' });
  usePageTitle('Contact');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading' });
    try {
      await api.sendMessage({
        name: form.name,
        email: form.email,
        subject: form.reason,
        message: form.message,
      });
      setForm(empty);
      setStatus({ type: 'ok' });
    } catch (err) {
      // 4xx: the server explained what to fix. Anything else: offer the message as an email.
      setStatus(err.status && err.status < 500 ? { type: 'invalid', msg: err.message } : { type: 'down' });
    }
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(form.reason)}&body=${encodeURIComponent(
    `${form.message}\n\n${form.name}\n${form.email}`
  )}`;

  return (
    <>
      <PageHeader title="Contact" subtitle="Tell me about the role or the project. You can also call, email or message me directly." />
      <div className="container page contact">
        <form onSubmit={submit} className="card contact-form">
          <h2>Send a message</h2>
          <div className="form-row">
            <label>
              Your name
              <input required value={form.name} onChange={set('name')} autoComplete="name" maxLength={100} />
            </label>
            <label>
              Your email
              <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" maxLength={200} />
            </label>
          </div>
          <label>
            What is it about?
            <select value={form.reason} onChange={set('reason')}>
              {reasons.map((r) => <option key={r}>{r}</option>)}
            </select>
          </label>
          <label>
            Message
            <textarea required rows={7} value={form.message} onChange={set('message')} maxLength={5000} />
          </label>
          <button className="btn btn-primary" type="submit" disabled={status.type === 'loading'}>
            {status.type === 'loading' ? 'Sending…' : 'Send message'}
          </button>

          <div role="status">
            {status.type === 'ok' && (
              <p className="alert ok">
                <span>
                  Message sent. I’ll reply to your email address. If it’s urgent,{' '}
                  <a href={profile.whatsapp} target="_blank" rel="noreferrer">message me on WhatsApp</a>.
                </span>
              </p>
            )}
            {status.type === 'invalid' && <p className="alert err">{status.msg}</p>}
            {status.type === 'down' && (
              <p className="alert err">
                <span>
                  The message couldn’t be sent from this page. What you wrote is still here:{' '}
                  <a href={mailto}>send it by email instead</a>.
                </span>
              </p>
            )}
          </div>
        </form>

        <ul className="contact-direct">
          <li>
            <span className="icon-box"><Mail size={22} /></span>
            <div><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
            <CopyButton text={profile.email} label="Copy email address" />
          </li>
          <li>
            <span className="icon-box"><Phone size={22} /></span>
            <div><span>Phone</span><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></div>
            <CopyButton text={profile.phone} label="Copy phone number" />
          </li>
          <li>
            <span className="icon-box"><WhatsApp size={22} /></span>
            <div><span>WhatsApp</span><a href={profile.whatsapp} target="_blank" rel="noreferrer">Start a chat</a></div>
          </li>
          <li>
            <span className="icon-box"><Github size={22} /></span>
            <div><span>GitHub</span><a href={profile.github} target="_blank" rel="noreferrer">{profile.githubUser}</a></div>
          </li>
          <li>
            <span className="icon-box"><MapPin size={22} /></span>
            <div><span>Location</span><strong>{profile.location}</strong></div>
          </li>
        </ul>
      </div>

      <section className="container faq">
        <h2>Common questions</h2>
        <div>
          {profile.faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
