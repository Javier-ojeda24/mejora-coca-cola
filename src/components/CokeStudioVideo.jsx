import { useEffect, useRef } from "react";

const FOCUSABLE = 'a[href],button:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])';

/** Accessible video lightbox. Nothing from YouTube loads until the user opens it. */
export default function CokeStudioVideo({ video, onClose, returnTo }) {
  const box = useRef(null);
  const closeBtn = useRef(null);

  useEffect(() => {
    if (!video) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "Tab" && box.current) {
        const list = [...box.current.querySelectorAll(FOCUSABLE)];
        if (!list.length) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      returnTo?.current?.focus?.();
    };
  }, [video, onClose, returnTo]);

  if (!video) return null;
  return (
    <div
      className="csmodal"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="csmodal__box" role="dialog" aria-modal="true" aria-label={video.title} ref={box}>
        <button type="button" className="csmodal__x" ref={closeBtn} onClick={onClose} aria-label="Cerrar video">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" />
          </svg>
        </button>
        <div className="csmodal__frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          />
        </div>
        <a className="csmodal__yt" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">
          Verlo en YouTube
          <span className="cs-sr"> (se abre en una pestaña nueva)</span>
        </a>
      </div>
    </div>
  );
}
