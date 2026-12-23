import { useLayoutEffect, useRef } from 'react';
import { reducedMotion } from '../motion';

// Holds a block back until it first scrolls into view, then swaps .reveal for .is-in, which plays
// the entrance (see "Motion" in index.css). Without IntersectionObserver, or with reduced motion,
// the content is simply visible.
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!('IntersectionObserver' in window) || reducedMotion()) return undefined;
    el.classList.add('reveal');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.replace('reveal', 'is-in');
        io.disconnect();
      },
      { rootMargin: '0px 0px -60px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className} style={delay ? { '--wait': `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  );
}
