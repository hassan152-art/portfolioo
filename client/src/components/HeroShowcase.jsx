import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { usePointerDepth } from '../motion';
import TechLogo from './TechLogo';

// The hero's code card types itself. Each line is a list of [token type, text] pairs.
const lines = [
  [['k', 'const'], ['', ' developer = {']],
  [['', '  '], ['p', 'name'], ['', ': '], ['s', "'Hassan Ahmed Siddiqui'"], ['', ',']],
  [['', '  '], ['p', 'role'], ['', ': '], ['s', "'Full-Stack Developer'"], ['', ',']],
  [['', '  '], ['p', 'city'], ['', ': '], ['s', "'Karachi, Pakistan'"], ['', ',']],
  [['', '  '], ['p', 'stack'], ['', ': ['], ['s', "'React'"], ['', ', '], ['s', "'Node.js'"], ['', ',']],
  [['', '          '], ['s', "'Express'"], ['', ', '], ['s', "'MongoDB'"], ['', '],']],
  [['', '  '], ['p', 'experience'], ['', ': '], ['s', "'1+ year'"], ['', ',']],
  [['', '  '], ['p', 'availableNow'], ['', ': '], ['k', 'true'], ['', ',']],
  [['', '};']],
];

// How many characters have been typed when each line starts, and when each token is finished.
// That is what times the logos: 'React' is typed, and the React logo comes out of the code.
const typedBy = {};
let typed = 0;
const starts = lines.map((line) => {
  const start = typed;
  line.forEach(([, text]) => {
    typed += text.length;
    typedBy[text] = typed;
  });
  return start;
});
const total = typed;

const chips = ['React', 'Node.js', 'MongoDB'];

// The route a request takes on the blue panel: React, down to Node.js, along to MongoDB.
const wire = (w) => `M ${w * 0.88 - 33} 12 H ${w - 42} Q ${w - 20} 12 ${w - 20} 34 V 388 Q ${w - 20} 410 ${w - 42} 410 H ${w * 0.12 + 33}`;

export default function HeroShowcase() {
  const box = useRef(null);
  const [width, setWidth] = useState(0);
  const [started, setStarted] = useState(false);
  const [run, setRun] = useState(0);
  usePointerDepth(box, '.hero');

  useLayoutEffect(() => {
    const measure = () => setWidth(box.current.clientWidth);
    measure();
    if (!('ResizeObserver' in window)) return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  // On a phone the card starts below the fold, so it waits until someone can see it.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setStarted(true);
      return undefined;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setStarted(true);
      io.disconnect();
    }, { threshold: 0.3 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const d = wire(width);

  return (
    <div ref={box} className={`showcase${started ? ' is-running' : ''}`} style={{ '--start': run ? '150ms' : '650ms', '--total': total }}>
      <div key={run} className="showcase-run">
        {width > 0 && (
          <>
            <svg className="wire" aria-hidden="true"><path d={d} pathLength="1" /></svg>
            <span className="packet" style={{ offsetPath: `path("${d}")` }} aria-hidden="true" />
          </>
        )}
        <figure className="editor" aria-label="A short profile written as JavaScript">
          <div className="editor-bar">
            <span className="dots" aria-hidden="true" />
            <span>hassan.js</span>
            <button type="button" className="run" onClick={() => setRun(run + 1)} aria-label="Run the code again"><Play size={12} aria-hidden="true" /> Run</button>
          </div>
          <pre>
            <code>
              {lines.map((line, i) => {
                const n = line.reduce((sum, [, text]) => sum + text.length, 0);
                return (
                  <span key={i} className="ln" style={{ '--n': n, '--from': starts[i] }}>
                    <span className="tx">{line.map(([type, text], j) => (type ? <span key={j} className={`t-${type}`}>{text}</span> : text))}</span>
                  </span>
                );
              })}
            </code>
          </pre>
        </figure>
        <div className="avatar-card" style={{ '--from': typedBy.true }}>
          <span className="avatar" aria-hidden="true">HS</span>
          <div><strong>Hassan Siddiqui</strong><span><i aria-hidden="true" /> Open to work</span></div>
        </div>
        {chips.map((name, i) => (
          <span key={name} className={`chip chip-${i + 1}`} style={{ '--from': typedBy[`'${name}'`] }} title={name}>
            <span><TechLogo name={name} size={34} /></span>
          </span>
        ))}
      </div>
    </div>
  );
}
