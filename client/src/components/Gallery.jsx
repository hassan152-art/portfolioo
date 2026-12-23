import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Reveal from './Reveal';

// Screens from inside the app. Click one to see it full size; arrow keys move, Escape closes.
export default function Gallery({ items, title }) {
  const [at, setAt] = useState(null);
  const dialog = useRef(null);
  const open = at !== null;

  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  const move = (by) => setAt((i) => (i + by + items.length) % items.length);
  const onKey = (e) => {
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  };

  return (
    <>
      <Reveal as="ul" className="gallery">
        {items.map((it, i) => (
          <li key={it.src} style={{ '--i': i }}>
            <button type="button" onClick={() => setAt(i)} aria-label={`Enlarge: ${it.caption}`}>
              <img src={it.src} alt="" width="1440" height="900" loading="lazy" />
            </button>
            <p>{it.caption}</p>
          </li>
        ))}
      </Reveal>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={`${title} screens`}
        onClose={() => setAt(null)}
        onKeyDown={onKey}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        {open && (
          <div>
            <img src={items[at].src} alt={items[at].caption} width="1440" height="900" />
            <div className="lightbox-bar">
              <p aria-live="polite">{items[at].caption}</p>
              {items.length > 1 && (
                <>
                  <button type="button" onClick={() => move(-1)} aria-label="Previous screen"><ChevronLeft size={22} /></button>
                  <button type="button" onClick={() => move(1)} aria-label="Next screen"><ChevronRight size={22} /></button>
                </>
              )}
              <button type="button" onClick={() => dialog.current.close()} aria-label="Close"><X size={22} /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
