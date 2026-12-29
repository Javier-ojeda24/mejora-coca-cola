import { useCallback, useEffect, useRef, useState } from "react";
import { BPM_DEFAULT, BPM_MAX, BPM_MIN, START_PATTERN, STEPS, TRACKS } from "../data/cokestudio.js";

/* ---------- Synthesized drum voices (no audio files) ---------- */
function noiseBuffer(ctx) {
  const buf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

function makeEngine() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = 0.8;
  const comp = ctx.createDynamicsCompressor();
  master.connect(comp);
  comp.connect(ctx.destination);
  const noise = noiseBuffer(ctx);

  const burst = (t, { type, freq, q = 1, peak, dur }) => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(peak, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f).connect(g).connect(master);
    src.start(t);
    src.stop(t + dur + 0.02);
  };

  const voices = {
    kick(t) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(160, t);
      o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
      g.gain.setValueAtTime(1, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
      o.connect(g).connect(master);
      o.start(t);
      o.stop(t + 0.42);
    },
    snare(t) {
      burst(t, { type: "highpass", freq: 1400, peak: 0.55, dur: 0.18 });
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(220, t);
      o.frequency.exponentialRampToValueAtTime(130, t + 0.1);
      g.gain.setValueAtTime(0.45, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      o.connect(g).connect(master);
      o.start(t);
      o.stop(t + 0.14);
    },
    hat(t) {
      burst(t, { type: "highpass", freq: 7500, peak: 0.32, dur: 0.06 });
    },
    clap(t) {
      [0, 0.012, 0.026].forEach((d) => burst(t + d, { type: "bandpass", freq: 1700, q: 1.2, peak: 0.5, dur: 0.05 }));
      burst(t + 0.03, { type: "bandpass", freq: 1500, q: 0.9, peak: 0.4, dur: 0.16 });
    },
  };
  return { ctx, play: (id, t) => voices[id]?.(t) };
}

const clone = (p) => p.map((r) => [...r]);
const label = (track, s) => `${track.name}, paso ${s + 1}`;

export default function CokeStudioBeat() {
  const [pattern, setPattern] = useState(() => clone(START_PATTERN));
  const [playing, setPlaying] = useState(false);
  const [bpm, setBpm] = useState(BPM_DEFAULT);
  const [step, setStep] = useState(-1);
  const [noAudio, setNoAudio] = useState(false);

  const engine = useRef(null);
  const patRef = useRef(pattern);
  const bpmRef = useRef(bpm);
  const timer = useRef(0);
  const visTimers = useRef(new Set());
  const next = useRef({ step: 0, time: 0 });
  const grid = useRef(null);
  const runId = useRef(0); // bumped by stop/unmount to invalidate a pending start()
  const mounted = useRef(true);
  const [rove, setRove] = useState({ t: 0, s: 0 });
  patRef.current = pattern;
  bpmRef.current = bpm;

  const ensure = useCallback(() => {
    if (engine.current) return engine.current;
    try {
      engine.current = makeEngine();
    } catch {
      engine.current = null;
    }
    if (!engine.current) setNoAudio(true);
    return engine.current;
  }, []);

  const stopLoop = useCallback(() => {
    clearInterval(timer.current);
    timer.current = 0;
    visTimers.current.forEach(clearTimeout);
    visTimers.current.clear();
  }, []);

  const start = useCallback(async () => {
    const id = ++runId.current;
    const eng = ensure();
    setPlaying(true);
    next.current = { step: 0, time: (eng?.ctx.currentTime ?? 0) + 0.06 };
    let visStart = performance.now() + 60;
    if (eng && eng.ctx.state === "suspended") {
      try {
        await eng.ctx.resume();
      } catch {
        /* ignore: visuals keep running */
      }
      if (id !== runId.current || !mounted.current) return;
      next.current.time = eng.ctx.currentTime + 0.06;
    }
    if (id !== runId.current || !mounted.current) return;
    const tick = () => {
      const dur = 60 / bpmRef.current / 2; // eighth notes
      const now = eng ? eng.ctx.currentTime : (performance.now() - visStart) / 1000;
      if (!eng && next.current.time === 0) next.current.time = 0.06;
      while (next.current.time < now + 0.12) {
        const s = next.current.step;
        const t = next.current.time;
        if (eng) patRef.current.forEach((row, i) => row[s] && eng.play(TRACKS[i].id, t));
        const delay = Math.max(0, (t - now) * 1000);
        const id = setTimeout(() => {
          visTimers.current.delete(id);
          setStep(s);
        }, delay);
        visTimers.current.add(id);
        next.current = { step: (s + 1) % STEPS, time: t + dur };
      }
    };
    stopLoop();
    visStart = performance.now();
    tick();
    timer.current = setInterval(tick, 25);
  }, [ensure, stopLoop]);

  const stop = useCallback(() => {
    runId.current++;
    stopLoop();
    setPlaying(false);
    setStep(-1);
  }, [stopLoop]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      runId.current++;
      stopLoop();
      engine.current?.ctx.close?.().catch(() => {});
    };
  }, [stopLoop]);

  const toggle = (t, s) => {
    const on = !pattern[t][s];
    setPattern((p) => p.map((r, i) => (i === t ? r.map((v, j) => (j === s ? (on ? 1 : 0) : v)) : r)));
    if (on && !playing) {
      const eng = ensure();
      if (eng) {
        eng.ctx.resume?.();
        eng.play(TRACKS[t].id, eng.ctx.currentTime + 0.01);
      }
    }
  };

  const clear = () => setPattern(TRACKS.map(() => Array(STEPS).fill(0)));
  const shuffle = () =>
    setPattern(
      TRACKS.map((tr) =>
        Array.from({ length: STEPS }, (_, s) => {
          const r = Math.random();
          if (tr.id === "kick") return s % 4 === 0 ? 1 : r < 0.14 ? 1 : 0;
          if (tr.id === "snare") return s % 4 === 2 ? 1 : r < 0.1 ? 1 : 0;
          if (tr.id === "hat") return r < 0.62 ? 1 : 0;
          return r < 0.22 ? 1 : 0;
        })
      )
    );

  const onKey = (e) => {
    const b = e.target.closest?.("button[data-t]");
    if (!b) return;
    let t = +b.dataset.t;
    let s = +b.dataset.s;
    if (e.key === "ArrowRight") s = Math.min(STEPS - 1, s + 1);
    else if (e.key === "ArrowLeft") s = Math.max(0, s - 1);
    else if (e.key === "ArrowDown") t = Math.min(TRACKS.length - 1, t + 1);
    else if (e.key === "ArrowUp") t = Math.max(0, t - 1);
    else return;
    e.preventDefault();
    setRove({ t, s });
    grid.current?.querySelector(`button[data-t="${t}"][data-s="${s}"]`)?.focus();
  };

  const spin = `${(240 / bpm).toFixed(2)}s`;
  const active = pattern.flat().filter(Boolean).length;

  return (
    <div className="csbeat" data-reveal>
      <div className="csbeat__deck">
        <div className={`csdisc${playing ? " is-on" : ""}`} style={{ "--spin": spin }} aria-hidden="true">
          <span className="csdisc__ring" />
          <span className="csdisc__ring csdisc__ring--2" />
          <span className="csdisc__label">
            <b>Coke</b>
            <i>Studio</i>
          </span>
          <span className="csdisc__arm" />
        </div>
        <div className="csbeat__ctl">
          <button type="button" className={`btn csbtn ${playing ? "csbtn--stop" : "csbtn--play"}`} onClick={playing ? stop : start} aria-pressed={playing}>
            {playing ? (
              <>
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
                </svg>
                Stop
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M8 5.500v13a1 1 0 0 0 1.500.86l10.500-6.500a1 1 0 0 0 0-1.720L9.500 4.640A1 1 0 0 0 8 5.500Z" fill="currentColor" />
                </svg>
                Play
              </>
            )}
          </button>
          <label className="csbpm">
            <span>
              Tempo <b>{bpm}</b> BPM
            </span>
            <input type="range" min={BPM_MIN} max={BPM_MAX} step={1} value={bpm} onChange={(e) => setBpm(+e.target.value)} aria-label={`Tempo en BPM, entre ${BPM_MIN} y ${BPM_MAX}`} />
          </label>
          <div className="csbeat__row">
            <button type="button" className="btn btn--line csbtn--ghost" onClick={shuffle}>
              Mezcla al azar
            </button>
            <button type="button" className="btn btn--line csbtn--ghost" onClick={clear} disabled={active === 0}>
              Limpiar
            </button>
          </div>
        </div>
      </div>

      <div className="csgrid" ref={grid} onKeyDown={onKey} role="group" aria-label="Secuenciador de 4 pistas por 8 pasos">
        {TRACKS.map((tr, t) => (
          <div className="csgrid__row" key={tr.id} style={{ "--tc": tr.color }}>
            <span className="csgrid__name">{tr.name}</span>
            <div className="csgrid__cells">
              {pattern[t].map((v, s) => (
                <button
                  key={s}
                  type="button"
                  data-t={t}
                  data-s={s}
                  tabIndex={rove.t === t && rove.s === s ? 0 : -1}
                  onFocus={() => setRove((r) => (r.t === t && r.s === s ? r : { t, s }))}
                  className={`cscell${v ? " is-on" : ""}${step === s ? " is-now" : ""}${s % 4 === 0 ? " is-beat" : ""}`}
                  aria-pressed={!!v}
                  aria-label={label(tr, s)}
                  onClick={() => toggle(t, s)}
                />
              ))}
            </div>
          </div>
        ))}
        <div className="csgrid__head" aria-hidden="true">
          <span />
          <div className="csgrid__cells">
            {Array.from({ length: STEPS }, (_, s) => (
              <i key={s} className={step === s ? "is-now" : ""} />
            ))}
          </div>
        </div>
      </div>

      <p className="csbeat__msg" role="status">
        {noAudio ? "Tu navegador no tiene audio disponible: podés armar el ritmo y ver cómo se mueve, pero no se va a escuchar." : ""}
      </p>
      <p className="csbeat__hint">Tocá los pasos para prender o apagar sonidos. Con el teclado, movete con las flechas y activá con Espacio o Enter.</p>
    </div>
  );
}
