import { useEffect } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const canTransition = () => Boolean(document.startViewTransition) && !reducedMotion();

// Animates every internal link with the View Transitions API. A project's screenshot grows from
// its card into the case study. Browsers without the API navigate as usual.
export function usePageTransitions() {
  const navigate = useNavigate();

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target || a.hasAttribute('download') || a.origin !== window.location.origin || a.hash) return;
      if (a.pathname === window.location.pathname || !canTransition()) return;

      e.preventDefault(); // React Router's own click handler then leaves this one to us.
      const shot = a.pathname.startsWith('/projects/') && a.closest('.feature, .project')?.querySelector('img.shot');
      if (shot) shot.style.viewTransitionName = 'shot';

      document.startViewTransition(async () => {
        flushSync(() => navigate(a.pathname));
        const next = document.querySelector('.detail-shot img');
        // Wait for the picture so it doesn't pop in halfway, but never hold the page up for it.
        if (next) await Promise.race([next.decode().catch(() => {}), new Promise((r) => setTimeout(r, 300))]);
      });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [navigate]);
}

// Writes the pointer's position over `area` to --mx and --my (-1 to 1) on `target`, eased.
export function usePointerDepth(target, area) {
  useEffect(() => {
    const el = target.current;
    const zone = el?.closest(area);
    if (!zone || reducedMotion() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    let x = 0, y = 0, toX = 0, toY = 0, frame = 0;
    const tick = () => {
      x += (toX - x) * 0.09;
      y += (toY - y) * 0.09;
      el.style.setProperty('--mx', x.toFixed(4));
      el.style.setProperty('--my', y.toFixed(4));
      frame = Math.abs(toX - x) + Math.abs(toY - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const aim = (nx, ny) => {
      toX = nx;
      toY = ny;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (e) => {
      const r = zone.getBoundingClientRect();
      aim(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const onLeave = () => aim(0, 0);
    zone.addEventListener('pointermove', onMove);
    zone.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      zone.removeEventListener('pointermove', onMove);
      zone.removeEventListener('pointerleave', onLeave);
    };
  }, [target, area]);
}
