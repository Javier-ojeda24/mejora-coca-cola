import { PALETTE } from "../data/social.js";

const PANTS = ["#2b2d42", "#3d405b", "#264653", "#5a3e36", "#1d1411", "#4a4e69"];

function Hair({ style, c }) {
  switch (style) {
    case "short":
      return <path d="M30 40c-2-16 8-24 20-24s23 8 20 24c-4-8-10-11-20-11s-16 3-20 11Z" fill={c} />;
    case "bun":
      return (
        <>
          <circle cx="50" cy="12" r="9" fill={c} />
          <path d="M30 42c-3-17 7-25 20-25s23 8 20 25c-3-9-9-13-20-13s-17 4-20 13Z" fill={c} />
        </>
      );
    case "long":
      return <path d="M27 46c-4-26 7-34 23-34s27 8 23 34l1 32c-4 4-10 4-13 0V46H39v32c-3 4-9 4-13 0Z" fill={c} />;
    case "curly":
      return (
        <>
          {[
            [32, 32, 8],
            [41, 22, 9],
            [53, 20, 9],
            [64, 24, 9],
            [70, 35, 8],
          ].map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} fill={c} />
          ))}
        </>
      );
    case "afro":
      return <circle cx="50" cy="34" r="27" fill={c} />;
    case "cap":
      return (
        <>
          <path d="M29 38c0-15 9-22 21-22s21 7 21 22Z" fill="#e60000" />
          <rect x="52" y="34" width="28" height="6" rx="3" fill="#b80000" />
        </>
      );
    case "braids":
      return (
        <>
          <path d="M30 40c-2-16 8-24 20-24s23 8 20 24c-4-8-10-11-20-11s-16 3-20 11Z" fill={c} />
          <rect x="24" y="38" width="7" height="40" rx="3.500" fill={c} />
          <rect x="69" y="38" width="7" height="40" rx="3.500" fill={c} />
        </>
      );
    default:
      return null; // bald
  }
}

/**
 * Own people illustration. Decorative (aria-hidden); size comes from the parent via CSS (height).
 * Props are palette indexes so the same figure can be rebuilt deterministically.
 */
export default function SocialFigure({ skin = 0, shirt = 0, hair = 0, style = "short", extra = "none", pants = 0, wave = false, h: _h, className = "", ...rest }) {
  const sk = PALETTE.skins[skin % PALETTE.skins.length];
  const sh = PALETTE.shirts[shirt % PALETTE.shirts.length];
  const hr = PALETTE.hairs[hair % PALETTE.hairs.length];
  const pn = PANTS[pants % PANTS.length];
  const dark = sh === "#1d1411";
  return (
    <svg className={`sofig ${className}`} viewBox="0 0 100 190" aria-hidden="true" focusable="false" {...rest}>
      <ellipse cx="50" cy="187" rx="30" ry="3.500" fill="rgba(60,0,0,.18)" />
      {/* hair behind head (long / afro) */}
      {(style === "afro" || style === "long") && <Hair style={style} c={hr} />}
      {/* legs */}
      <rect x="35" y="116" width="13" height="70" rx="6.500" fill={pn} />
      <rect x="52" y="116" width="13" height="70" rx="6.500" fill={pn} />
      <rect x="32" y="180" width="19" height="8" rx="4" fill={dark ? "#e60000" : "#1d1411"} />
      <rect x="49" y="180" width="19" height="8" rx="4" fill={dark ? "#e60000" : "#1d1411"} />
      {/* back arm (left) */}
      <g>
        <path d="M30 76 18 112" stroke={sh} strokeWidth="13" strokeLinecap="round" />
        <circle cx="17" cy="115" r="6.500" fill={sk} />
      </g>
      {/* torso */}
      <rect x="24" y="64" width="52" height="64" rx="24" fill={sh} />
      <rect x="44" y="56" width="12" height="14" rx="5" fill={sk} />
      {extra === "scarf" && <path d="M36 66c8 8 20 8 28 0l2 8c-10 8-22 8-32 0Z" fill="#e60000" />}
      {/* front arm (right): waves when requested */}
      <g className={wave ? "sofig__arm is-wave" : "sofig__arm"} style={{ transformOrigin: "70px 76px" }}>
        {wave ? (
          <>
            <path d="M70 76 86 46" stroke={sh} strokeWidth="13" strokeLinecap="round" />
            <circle cx="87" cy="42" r="6.500" fill={sk} />
          </>
        ) : (
          <>
            <path d="M70 76 82 112" stroke={sh} strokeWidth="13" strokeLinecap="round" />
            <circle cx="83" cy="115" r="6.500" fill={sk} />
          </>
        )}
      </g>
      {/* head */}
      <circle cx="50" cy="42" r="20" fill={sk} />
      {style !== "long" && style !== "afro" && <Hair style={style} c={hr} />}
      {(style === "afro" || style === "long") && <path d="M30 38c0-12 9-18 20-18s20 6 20 18c-5-6-11-8-20-8s-15 2-20 8Z" fill={hr} />}
      <circle cx="43" cy="44" r="2.200" fill="#1d1411" />
      <circle cx="57" cy="44" r="2.200" fill="#1d1411" />
      <path d="M42 51c4 5 12 5 16 0" fill="none" stroke="#1d1411" strokeWidth="2.200" strokeLinecap="round" />
      {extra === "glasses" && (
        <g fill="none" stroke="#1d1411" strokeWidth="1.800">
          <circle cx="43" cy="44" r="6.500" />
          <circle cx="57" cy="44" r="6.500" />
          <path d="M49.500 44h1" />
        </g>
      )}
      <circle cx="37" cy="50" r="3.200" fill="#ff7a7a" opacity=".35" />
      <circle cx="63" cy="50" r="3.200" fill="#ff7a7a" opacity=".35" />
    </svg>
  );
}
