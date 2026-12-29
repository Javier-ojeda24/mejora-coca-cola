import { useEffect, useId, useRef, useState } from "react";

/**
 * Themed replacement for a native <select> (the OS dropdown cannot be styled).
 * Accessible listbox: button + role="listbox". Keys: Arrows, Home/End, Enter/Space, Esc, type-ahead (e.g. "19" jumps to 1999).
 *  options  [{ value, label }]
 */
export default function DateSelect({ label, placeholder, value, onChange, options }) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [up, setUp] = useState(false);
  const rootRef = useRef(null);
  const btnRef = useRef(null);
  const listRef = useRef(null);
  const typed = useRef({ text: "", t: 0 });

  const selIndex = options.findIndex((o) => String(o.value) === String(value));
  const current = selIndex >= 0 ? options[selIndex] : null;

  const openList = () => {
    const btn = btnRef.current;
    const hero = btn.closest(".phero");
    const r = btn.getBoundingClientRect();
    // Drop up when the hero would clip the list below (its bottom curve takes ~90 px).
    const room = (hero ? hero.getBoundingClientRect().bottom - 90 : window.innerHeight) - r.bottom;
    setUp(room < 280 && r.top > 280);
    setActive(selIndex >= 0 ? selIndex : 0);
    setOpen(true);
  };
  const close = (refocus) => {
    setOpen(false);
    if (refocus) btnRef.current?.focus();
  };
  const pick = (i) => {
    onChange(String(options[i].value));
    close(true);
  };

  // Close on outside press; keep the active option visible while moving with the keyboard.
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    listRef.current?.focus({ preventScroll: true });
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);
  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onBtnKey = (e) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      openList();
    }
  };
  const onListKey = (e) => {
    const last = options.length - 1;
    const move = (i) => {
      e.preventDefault();
      setActive(Math.max(0, Math.min(last, i)));
    };
    if (e.key === "ArrowDown") move(active + 1);
    else if (e.key === "ArrowUp") move(active - 1);
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(last);
    else if (e.key === "PageDown") move(active + 7);
    else if (e.key === "PageUp") move(active - 7);
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close(true);
    } else if (e.key === "Tab") setOpen(false);
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const now = Date.now();
      typed.current.text = now - typed.current.t > 700 ? e.key : typed.current.text + e.key;
      typed.current.t = now;
      const hit = options.findIndex((o) => String(o.label).toLowerCase().startsWith(typed.current.text.toLowerCase()));
      if (hit >= 0) setActive(hit);
    }
  };

  return (
    <div className="dsel" ref={rootRef}>
      <span id={`${uid}-l`}>{label}</span>
      <div className="dsel__box">
        <button
          ref={btnRef}
          type="button"
          className={`dsel__btn${current ? "" : " is-empty"}`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={`${uid}-l ${uid}-b`}
          onClick={() => (open ? close(false) : openList())}
          onKeyDown={onBtnKey}
        >
          <span id={`${uid}-b`}>{current ? current.label : placeholder}</span>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {open && (
          <ul
            ref={listRef}
            className={`dsel__list${up ? " is-up" : ""}`}
            role="listbox"
            tabIndex={-1}
            aria-labelledby={`${uid}-l`}
            aria-activedescendant={`${uid}-o${active}`}
            onKeyDown={onListKey}
          >
            {options.map((o, i) => (
              <li
                key={o.value}
                id={`${uid}-o${i}`}
                role="option"
                aria-selected={i === selIndex}
                className={`dsel__opt${i === active ? " is-active" : ""}`}
                onPointerEnter={() => setActive(i)}
                onClick={() => pick(i)}
              >
                {o.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
