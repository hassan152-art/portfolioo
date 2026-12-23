import { useState } from 'react';
import CodeFigure from './CodeFigure';

// The real path a contact message takes through this site. Snippets are from its own source.
const steps = [
  {
    name: 'The form',
    tech: 'React',
    text: 'You fill in the contact form. React keeps the fields in state and sends them as JSON. If the server can’t be reached, your message stays on screen and you get an email link instead.',
    file: 'client/src/pages/Contact.jsx',
    code: `try {
  await api.sendMessage({
    name: form.name,
    email: form.email,
    subject: form.reason,
    message: form.message,
  });
  setForm(empty);
  setStatus({ type: 'ok' });
} catch (err) {`,
  },
  {
    name: 'The API',
    tech: 'Node.js, Express',
    text: 'Express checks everything again on the server, because a browser can’t be trusted to. Bad input gets a clear 400 reply.',
    file: 'server/index.js',
    code: `const { name, email, subject, message } = req.body || {};

if (!name || !email || !message)
  return res.status(400).json({
    message: 'Name, email and message are required',
  });

await Message.create({ name, email, subject, message });
res.status(201).json({ ok: true });`,
  },
  {
    name: 'The database',
    tech: 'MongoDB, Mongoose',
    text: 'The schema sets the rules one last time: required fields, length limits, and every new message starts unread.',
    file: 'server/models.js',
    code: `name:    { type: String, required: true, maxlength: 100 },
email:   { type: String, required: true, maxlength: 200 },
message: { type: String, required: true, maxlength: 5000 },
read:    { type: Boolean, default: false },`,
  },
  {
    name: 'My inbox',
    tech: 'JWT, React',
    text: 'I read it in a private dashboard. The same route that anyone can post to needs a signed token to read from.',
    file: 'server/index.js',
    code: `messages.get('/', auth, wrap(async (req, res) =>
  res.json(await Message.find().sort({ createdAt: -1 }))
));`,
  },
];

export default function RequestTrace() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  const onKeyDown = (e) => {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (active + move + steps.length) % steps.length;
    setActive(next);
    document.getElementById(`trace-tab-${next}`)?.focus();
  };

  return (
    <div className="trace">
      <div className="trace-steps" role="tablist" aria-label="Path of a contact message" onKeyDown={onKeyDown} style={{ '--at': active }}>
        {steps.map((s, i) => (
          <button
            key={s.name}
            id={`trace-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-controls="trace-panel"
            tabIndex={active === i ? 0 : -1}
            className={i <= active ? 'reached' : ''}
            onClick={() => setActive(i)}
          >
            <span className="trace-dot" aria-hidden="true" />
            <strong>{s.name}</strong>
            <span>{s.tech}</span>
          </button>
        ))}
      </div>
      <div className="trace-panel" id="trace-panel" role="tabpanel" aria-labelledby={`trace-tab-${active}`}>
        <div key={active} className="trace-step">
          <p>{step.text}</p>
          <CodeFigure file={step.file} code={step.code} />
        </div>
      </div>
    </div>
  );
}
