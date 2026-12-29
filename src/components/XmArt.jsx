// Flat illustrations for the Navidad timeline (drawn for this redesign, no external assets).
// Every one is a 300x300 viewBox so the stage can size them the same way.

const ART = {
  santa: (
    <>
      <path d="M68 175Q70 290 150 290Q230 290 232 175Q200 215 150 205Q100 215 68 175Z" fill="#fff" />
      <circle cx="150" cy="168" r="70" fill="#f6c9a0" />
      <path d="M68 175Q70 290 150 290Q230 290 232 175Q205 232 150 226Q95 232 68 175Z" fill="#fff" />
      <circle cx="112" cy="176" r="11" fill="#f08a7a" opacity=".55" />
      <circle cx="188" cy="176" r="11" fill="#f08a7a" opacity=".55" />
      <circle cx="124" cy="156" r="5" fill="#222" />
      <circle cx="176" cy="156" r="5" fill="#222" />
      <path d="M104 190Q128 164 150 190Q172 164 196 190Q172 212 150 200Q128 212 104 190Z" fill="#fff" />
      <path d="M70 132Q74 24 150 34Q226 24 230 132Z" fill="#e60000" />
      <rect x="54" y="116" width="192" height="34" rx="17" fill="#fff" />
      <circle cx="226" cy="40" r="17" fill="#fff" />
    </>
  ),
  bear: (
    <>
      <circle cx="90" cy="102" r="24" fill="#f4f8ff" />
      <circle cx="210" cy="102" r="24" fill="#f4f8ff" />
      <circle cx="90" cy="104" r="12" fill="#cfd9e6" />
      <circle cx="210" cy="104" r="12" fill="#cfd9e6" />
      <circle cx="150" cy="160" r="80" fill="#f4f8ff" />
      <ellipse cx="150" cy="188" rx="40" ry="30" fill="#e2eaf3" />
      <ellipse cx="150" cy="174" rx="15" ry="10" fill="#1b2430" />
      <path d="M150 184V198M132 200Q150 212 168 200" stroke="#1b2430" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="120" cy="146" r="6" fill="#1b2430" />
      <circle cx="180" cy="146" r="6" fill="#1b2430" />
      <path d="M78 234Q150 268 222 234L230 266Q150 302 70 266Z" fill="#e60000" />
      <path d="M196 252L216 296L238 288L218 248Z" fill="#c40000" />
    </>
  ),
  truck: (
    <>
      <path d="M26 226H282" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
      <rect x="34" y="116" width="166" height="92" rx="10" fill="#e60000" />
      <path d="M34 168Q92 128 140 168T200 160V190Q140 212 90 190T34 196Z" fill="#fff" opacity=".9" />
      <path d="M200 142H244L270 174V208H200Z" fill="#e60000" />
      <path d="M212 152H240L258 174H212Z" fill="#cfeaff" />
      <circle cx="84" cy="214" r="24" fill="#1d1d1d" />
      <circle cx="84" cy="214" r="9" fill="#bbb" />
      <circle cx="232" cy="214" r="24" fill="#1d1d1d" />
      <circle cx="232" cy="214" r="9" fill="#bbb" />
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} className="xmart__bulb" cx={46 + i * 19} cy="106" r="6" fill={["#ffd166", "#fff6e5", "#5fe08e", "#ff8a7a"][i % 4]} style={{ "--bi": i }} />
      ))}
      <path d="M40 106Q120 130 196 106" fill="none" stroke="#fff" strokeWidth="2" opacity=".5" />
    </>
  ),
  magia: (
    <>
      <circle cx="150" cy="150" r="104" fill="#fff" opacity=".12" />
      <path d="M150 34L170 130L266 150L170 170L150 266L130 170L34 150L130 130Z" fill="#ffd166" />
      <path d="M232 52L238 78L264 84L238 90L232 116L226 90L200 84L226 78Z" fill="#fff6e5" className="xmart__tw" />
      <path d="M66 214L71 232L90 237L71 242L66 260L61 242L42 237L61 232Z" fill="#fff6e5" className="xmart__tw" style={{ "--bi": 3 }} />
      <circle cx="150" cy="150" r="14" fill="#fff6e5" />
    </>
  ),
  casa: (
    <>
      <path d="M44 150L150 62L256 150Z" fill="#f4f8ff" />
      <path d="M58 150L150 74L242 150Z" fill="#b33a2e" />
      <path d="M58 150Q90 138 118 150Q150 138 182 150Q214 138 242 150L242 160H58Z" fill="#fff" />
      <rect x="62" y="154" width="176" height="104" fill="#f2e6d0" />
      <rect x="92" y="176" width="48" height="46" rx="6" fill="#ffd166" />
      <path d="M116 176V222M92 199H140" stroke="#8a5a00" strokeWidth="4" />
      <rect x="170" y="196" width="40" height="62" rx="6" fill="#7a3b1c" />
      <path d="M150 24L156 40L172 42L160 52L164 68L150 60L136 68L140 52L128 42L144 40Z" fill="#ffd166" className="xmart__tw" />
      <path d="M30 262H270" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".6" />
    </>
  ),
  gestos: (
    <>
      <path d="M150 258C32 176 52 66 150 110C248 66 268 176 150 258Z" fill="#e60000" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
      <circle cx="150" cy="164" r="38" fill="#fff" />
      <circle cx="150" cy="164" r="24" fill="none" stroke="#e60000" strokeWidth="5" />
      <path d="M96 150V190M90 150V164Q90 172 96 172Q102 172 102 164V150M206 150Q220 164 206 190V150" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" />
    </>
  ),
  papel: (
    <>
      <rect x="62" y="136" width="176" height="124" rx="12" fill="#e60000" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={84 + (i % 4) * 44} cy={162 + Math.floor(i / 4) * 36} r="5" fill="#fff" opacity=".55" />
      ))}
      <rect x="52" y="112" width="196" height="38" rx="10" fill="#c40000" />
      <rect x="134" y="112" width="32" height="148" fill="#ffd166" />
      <path d="M150 112Q96 50 108 100Q112 112 150 112ZM150 112Q204 50 192 100Q188 112 150 112Z" fill="#ffd166" stroke="#c98a00" strokeWidth="3" />
      <rect x="188" y="24" width="96" height="62" rx="18" fill="#25d366" />
      <path d="M208 84L196 106L228 86Z" fill="#25d366" />
      <circle cx="220" cy="55" r="6" fill="#fff" className="xmart__tw" />
      <circle cx="238" cy="55" r="6" fill="#fff" className="xmart__tw" style={{ "--bi": 1 }} />
      <circle cx="256" cy="55" r="6" fill="#fff" className="xmart__tw" style={{ "--bi": 2 }} />
    </>
  ),
};

export default function XmArt({ name }) {
  return (
    <svg className="xmart" viewBox="0 0 300 300" aria-hidden="true">
      {ART[name]}
    </svg>
  );
}
