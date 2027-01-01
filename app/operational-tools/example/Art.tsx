import type { BoardId, Done } from "./boards";
import s from "./play.module.css";

// Five drawn dashboards, 800 by 520. Each part of a picture changes when its own item is settled, in any order.
// All the movement is in the stylesheet, and it's off for anyone who asks their device for less motion.

const on = (yes: boolean, name: string) => `${name} ${yes ? s.on : ""}`;

type FigureProps = { x: number; y: number; size?: number; skin: string; hair: string; top: string; legs: string; apron?: string; bun?: boolean; dress?: string };

function Figure({ x, y, size = 1, skin, hair, top, legs, apron, bun, dress }: FigureProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <ellipse cx="4" cy="0" rx="26" ry="5" fill="#000" opacity=".16" />
      <path d="M-12-44h24l-2 43h-8l-2-28-2 28h-8z" fill={legs} />
      <path d="M-15-88q15-9 30 0l5 34-7 3-1 11h-24l-1-11-7-3z" fill={top} />
      {dress && <path d="M-12-52h24l13 50h-50z" fill={dress} />}
      {apron && <path d="M-9-76h18l4 46h-26z" fill={apron} />}
      <path d="M-5-98h10v10q-5 4-10 0z" fill={skin} />
      <circle cx="0" cy="-107" r="13" fill={skin} />
      <path d="M-14-105q-2-18 14-18t14 18q-4-9-12-10-9 1-16 10z" fill={hair} />
      {bun && <circle cx="-9" cy="-123" r="7" fill={hair} />}
      <path d="M-5-102q5 5 10 0" fill="none" stroke="#3a1c14" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}


type ArtProps = { done: Done; id: string };

/* Distribution: see inside each truck */
function Dock({ done }: ArtProps) {
  const short = [3, 4, 5];
  const kinds = ["#d89b5b", "#c98546", "#6f9f6a", "#e0b070", "#b9743c"];
  return (
    <>
      <path d="M0 0h800v520H0z" fill="#245f63" />
      <path d="M0 0h800v62H0z" fill="#1b4b50" />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * 76 - 10} 0h6v62h-6z`} fill="#143b40" />)}
      <path d="M0 410h800v110H0z" fill="#d8cfbd" />
      <path d="M0 410h800v10H0z" fill="#b5aa95" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${24 + i * 256} 0)`}>
          <path d="M0 92h240v318H0z" fill="#143b40" />
          <path d="M8 100h224v310H8z" fill="#3b7c7f" />
          <rect x="18" y="108" width="52" height="42" rx="8" fill="#f6efe0" />
          <text x="44" y="138" textAnchor="middle" fontSize="28" fontWeight="600" fill="#143b40">{i + 1}</text>
          <circle cx="206" cy="129" r="16" fill="#143b40" />
          <circle cx="206" cy="129" r="11" fill="#e8662a" />
          <circle className={on(done[i], s.fade)} cx="206" cy="129" r="11" fill="#8fe08a" />
          <ellipse cx="120" cy="414" rx="116" ry="9" fill="#000" opacity=".18" />
          <path d="M10 188h172v200H10z" fill="#f6efe0" />
          <path d="M18 196h156v180H18z" fill="#2c4245" />
          <path d="M186 250h22q6 0 9 6l15 40v92h-46z" fill="#e8662a" />
          <path d="M194 262h12l13 34h-25z" fill="#cfe6ea" />
          <path d="M10 380h222v12H10z" fill="#33393b" />
          {[44, 84, 204].map((x) => <g key={x}><circle cx={x} cy="396" r="17" fill="#22282a" /><circle cx={x} cy="396" r="7" fill="#c9c9c4" /></g>)}
          {Array.from({ length: 20 }, (_, n) => {
            const row = Math.floor(n / 5);
            const x = 22 + (n % 5) * 30;
            const y = 333 - row * 43;
            const gap = n >= 20 - short[i] - 1;
            const box = (
              <>
                <rect x={x} y={y} width="28" height="40" rx="3" fill={kinds[(n * 7 + i * 3) % 5]} />
                <path d={`M${x + 11} ${y}h6v14h-6z`} fill="#fff" opacity=".4" />
              </>
            );
            return gap ? (
              <g key={n}>
                <rect x={x + 1.5} y={y + 1.5} width="25" height="37" rx="3" fill="none" stroke="#f6c3a5" strokeWidth="2" strokeDasharray="5 4" />
                <g className={on(done[i], s.drop)} style={{ transitionDelay: `${(n % 5) * 0.09}s` }}>{box}</g>
              </g>
            ) : <g key={n}>{box}</g>;
          })}
        </g>
      ))}
      <path d="M0 440h800" stroke="#f0b83c" strokeWidth="9" strokeDasharray="34 22" />
      <g transform="translate(560 500)">
        <ellipse cx="50" cy="2" rx="84" ry="7" fill="#000" opacity=".18" />
        <path d="M0-52h66l12 20v24H0z" fill="#f0b83c" /><path d="M10-98h50v8H10zM12-92h6v42h-6zM52-92h6v46h-6z" fill="#33393b" />
        <path d="M84-112h8V-4h-8zM92-12h46v7H92z" fill="#33393b" />
        <rect x="98" y="-46" width="34" height="33" rx="3" fill="#c98546" />
        <circle cx="16" cy="-4" r="13" fill="#22282a" /><circle cx="62" cy="-4" r="13" fill="#22282a" />
      </g>
      <Figure x={180} y={504} size={0.98} skin="#8a5638" hair="#f0b83c" top="#e8662a" legs="#1b3a4a" />
    </>
  );
}

/* Marketing: the week on one wall */
function Week({ done }: ArtProps) {
  const col = (i: number) => 26 + i * 151;
  const Post = ({ tone }: { tone: string }) => (
    <><rect width="132" height="128" rx="14" fill={tone} /><path d="M24 34h84q10 0 10 10v28q0 10-10 10H62L44 98V82H24q-10 0-10-10V44q0-10 10-10z" fill="#fff" /><path d="M30 50h70M30 65h46" stroke={tone} strokeWidth="7" strokeLinecap="round" /></>
  );
  const Mail = ({ tone }: { tone: string }) => (
    <><rect width="132" height="128" rx="14" fill={tone} /><path d="M20 38h92v60H20z" fill="#fff" /><path d="m20 38 46 34 46-34" fill="none" stroke={tone} strokeWidth="6" /></>
  );
  const Mug = ({ x = 66, y = 90, k = 1 }: { x?: number; y?: number; k?: number }) => (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M20-38q24-2 22 16-2 16-24 16" fill="none" stroke="#fff6ea" strokeWidth="8" />
      <path d="M-26-46h52l-5 46q-21 8-42 0z" fill="#fff6ea" /><path d="M-25-30h50l-2 14h-46z" fill="#ffb84d" />
      <path d="M-10-56q-8-10 0-20M8-56q-8-10 0-20" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" />
    </g>
  );
  const Photo = ({ tone }: { tone: string }) => (
    <><rect width="132" height="128" rx="14" fill={tone} /><path d="M0 96h132v18q0 14-14 14H14q-14 0-14-14z" fill="#000" opacity=".16" /><Mug /></>
  );
  const Film = () => (
    <><rect width="132" height="128" rx="14" fill="#47307f" /><path d="M36 128V98q0-22 30-22t30 22v30z" fill="#ff8f6b" /><circle cx="66" cy="54" r="21" fill="#c98d66" /><path d="M44 54q-2-28 22-28t22 28q-6-14-22-15-16 1-22 15z" fill="#2a1a22" /><path d="M59 62q7 6 14 0" fill="none" stroke="#3a1c14" strokeWidth="3" strokeLinecap="round" /><rect x="14" y="100" width="104" height="19" rx="6" fill="#1f1440" /><path d="M24 110h50M82 110h26" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></>
  );
  const Poster = () => (
    <><rect width="132" height="128" rx="14" fill="#e4572e" /><circle cx="66" cy="66" r="46" fill="#ffb84d" /><Mug y={100} k={1.25} /></>
  );
  const Wait = ({ children }: { children: React.ReactNode }) => (
    <><rect x="2" y="2" width="128" height="124" rx="13" fill="#fff" stroke="#b49bdc" strokeWidth="3.5" strokeDasharray="9 7" /><g fill="none" stroke="#c9b8e6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">{children}</g></>
  );
  return (
    <>
      <path d="M0 0h800v520H0z" fill="#6a46b5" />
      <path d="M0 404q200-60 400-20t400-30v166H0z" fill="#5636a0" />
      <rect x="12" y="22" width="776" height="366" rx="22" fill="#f4eefe" />
      {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => (
        <g key={day}>
          <text x={col(i) + 66} y="62" textAnchor="middle" fontSize="24" fontWeight="600" fill="#47307f">{day}</text>
          {i > 0 && <path d={`M${col(i) - 11} 78h3v290h-3z`} fill="#dccff3" />}
        </g>
      ))}
      <g transform={`translate(${col(0)} 82)`}><Photo tone="#2f9c95" /></g>
      <g transform={`translate(${col(1)} 82)`}><Wait><circle cx="66" cy="54" r="21" /><path d="M34 104q0-26 32-26t32 26" /></Wait><g className={on(done[0], s.stamp)}><Film /></g></g>
      <g transform={`translate(${col(2)} 82)`}><Wait><path d="M20 38h92v60H20zM20 38l46 34 46-34" /></Wait><g className={on(done[1], s.stamp)}><Mail tone="#e4572e" /></g></g>
      <g transform={`translate(${col(3)} 82)`}><Post tone="#ff8f6b" /></g>
      <g transform={`translate(${col(4)} 82)`}><Wait><circle cx="66" cy="62" r="34" /><path d="M48 48h36l-4 32H52z" /></Wait><g className={on(done[2], s.stamp)}><Poster /></g></g>
      <g transform={`translate(${col(0)} 228)`}><Post tone="#7d5bd0" /></g>
      <g transform={`translate(${col(1)} 228)`}><Mail tone="#2f9c95" /></g>
      <g transform={`translate(${col(2)} 228)`}><Photo tone="#f2789b" /></g>
      <g transform={`translate(${col(3)} 228)`}><Photo tone="#47307f" /></g>
      <g transform={`translate(${col(4)} 228)`}><Post tone="#2f9c95" /></g>
      <path d="M60 456h650" stroke="#8d6bd6" strokeWidth="12" strokeLinecap="round" />
      <path className={s.grow} style={{ transform: `scaleX(${0.4 + done.filter(Boolean).length * 0.2})`, transformOrigin: "60px 456px" }} d="M60 456h650" stroke="#ffb84d" strokeWidth="12" strokeLinecap="round" />
      <path d="M716 486v-84h6v84z" fill="#fff" /><path d="M722 402l50 17-50 18z" fill="#e4572e" />
      <g className={on(done.every(Boolean), s.fade)}>
        {[[600, 420, "#ffb84d"], [640, 408, "#ff8f6b"], [676, 428, "#fff"], [560, 430, "#2fc9bf"], [752, 462, "#ffb84d"], [770, 440, "#2fc9bf"]].map(([x, y, c]) => <rect key={`${x}`} x={x} y={y} width="11" height="11" rx="2" fill={`${c}`} transform={`rotate(${Number(x) % 60} ${x} ${y})`} />)}
      </g>
    </>
  );
}

/* Engineering: the drawing is the dashboard */
function Drawing({ done, id }: ArtProps) {
  const all = done.every(Boolean);
  const posts = Array.from({ length: 13 }, (_, i) => 130 + i * 45);
  const line = { fill: "none", stroke: "#d6e8ff", strokeWidth: 3, strokeDasharray: "9 7", strokeLinejoin: "round" as const };
  return (
    <>
      <defs>
        <pattern id={`${id}g`} width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0v40" fill="none" stroke="#fff" strokeWidth="1" opacity=".16" /></pattern>
        <linearGradient id={`${id}s`} x2="0" y2="1"><stop stopColor="#8fd0ea" /><stop offset="1" stopColor="#f4f3d8" /></linearGradient>
      </defs>
      <path d="M0 0h800v520H0z" fill="#1f57a4" />
      <path d="M0 0h800v520H0z" fill={`url(#${id}g)`} />
      <g className={on(all, s.fade)}>
        <path d="M0 0h800v520H0z" fill={`url(#${id}s)`} />
        <circle cx="660" cy="86" r="38" fill="#fff3c0" />
        <path d="M0 300q160-90 330-40t470-60v320H0z" fill="#9cc79a" />
      </g>
      <g fill={all ? "#5f9a6a" : "#1a4c92"} stroke="#d6e8ff" strokeWidth={all ? 0 : 2.5} className={s.tint}>
        <path d="M-4 352h128q34 6 46 60l20 112H-4z" /><path d="M804 352H676q-34 6-46 60l-20 112h194z" />
      </g>
      <path className={s.tint} d="M176 438q112-20 224 0t224 0l-14 84H190z" fill={all ? "#4fa3c9" : "#2a66b6"} />
      <path d="M210 462q50-9 96 0M380 478q56-9 104 0M330 500q40-7 76 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".6" />
      {[[44, 352], [744, 352]].map(([x, y]) => (
        <g key={x} className={s.tint} stroke="#d6e8ff" strokeWidth={all ? 0 : 2.5} fill={all ? "#3c7550" : "#1f57a4"}>
          <path d={`M${x - 6} ${y}v-46h12v46z`} fill={all ? "#7a5340" : "#1f57a4"} /><path d={`M${x} ${y - 138}q38 2 36 44 10 50-36 52-46-2-36-52-2-42 36-44z`} />
        </g>
      ))}
      <path d="M96 338h72v90H96z" fill="#c9ccd1" /><path d="M140 338h28v90h-28z" fill="#a9adb5" /><path d="M84 420h98v26H84z" fill="#b6bac1" />
      <path d="M150 352Q400 120 650 352" fill="none" stroke="#e9edf2" strokeWidth="17" /><path d="M150 358Q400 126 650 358" fill="none" stroke="#b6bac1" strokeWidth="6" />
      {posts.slice(1, 12).map((x) => { const t = (x - 150) / 500; return t > 0.04 && t < 0.96 ? <path key={x} d={`M${x} ${352 - 464 * t * (1 - t)}V330`} stroke="#e9edf2" strokeWidth="3.5" /> : null; })}
      <path className={on(!done[0], s.fade)} {...line} d="M632 340h72v88h-72zM620 428h98v24h-98z" />
      <g className={on(done[0], s.rise)}><path d="M632 338h72v90h-72z" fill="#c9ccd1" /><path d="M676 338h28v90h-28z" fill="#a9adb5" /><path d="M606 420h124v32H606z" fill="#b6bac1" /></g>
      <path className={on(!done[1], s.fade)} {...line} d="M70 318h660v22H70z" />
      <g className={on(done[1], s.fade)}><path d="M70 316h660v26H70z" fill="#c98546" /><path d="M70 334h660v8H70z" fill="#9c6330" />{Array.from({ length: 21 }, (_, i) => <path key={i} d={`M${100 + i * 31} 316h3v18h-3z`} fill="#9c6330" />)}</g>
      <g className={on(all, s.fade)}>
        <g transform="translate(424 316)"><circle cx="-26" cy="-17" r="16" fill="none" stroke="#26324a" strokeWidth="5" /><circle cx="28" cy="-17" r="16" fill="none" stroke="#26324a" strokeWidth="5" /><path d="M-26-17l14-24h30l10 24M-12-41 2-17l16-24M16-50h12" fill="none" stroke="#ffb84d" strokeWidth="5" strokeLinecap="round" /></g>
        <Figure x={420} y={306} size={0.72} skin="#8a5638" hair="#17121a" top="#ffb84d" legs="#26324a" bun />
        <Figure x={250} y={317} size={0.74} skin="#e3b08c" hair="#8f8a93" top="#2f6b66" legs="#47201a" />
      </g>
      <path className={on(!done[2], s.fade)} {...line} d="M100 270h600M100 292h600" />{posts.map((x) => <path key={x} className={on(!done[2], s.fade)} {...line} d={`M${x} 270v46`} />)}
      <g className={on(done[2], s.fade)}><path d="M96 262h608v10H96zM96 286h608v7H96z" fill="#f0623f" />{posts.map((x) => <path key={x} d={`M${x - 4} 262h8v56h-8z`} fill="#f0623f" />)}</g>
      <path d="M70 196v-22M730 196v-22M70 185h660" className={on(!all, s.fade)} stroke="#d6e8ff" strokeWidth="2.5" fill="none" />
      <g className={on(!all, s.fade)}><path d="M344 168h112v34H344z" fill="#1f57a4" /><text x="400" y="193" textAnchor="middle" fontSize="21" fill="#fff">180 feet</text></g>
    </>
  );
}

/* Web design: the client's own page, filling in */
function Site({ done }: ArtProps) {
  return (
    <>
      <path d="M0 0h800v520H0z" fill="#ffcf5c" />
      <path d="M0 380q220-80 430-20t370-50v210H0z" fill="#f7b93e" />
      <rect x="44" y="30" width="712" height="474" rx="20" fill="#000" opacity=".14" />
      <rect x="44" y="20" width="712" height="474" rx="20" fill="#fff" />
      <path d="M44 60V40q0-20 20-20h672q20 0 20 20v20z" fill="#2c2a4a" />
      {["#f0623f", "#ffcf5c", "#6fc08a"].map((c, i) => <circle key={c} cx={70 + i * 24} cy="40" r="7.5" fill={c} />)}
      <rect x="160" y="29" width="330" height="22" rx="11" fill="#45426b" />
      <g transform="translate(70 78)"><circle cx="18" cy="19" r="18" fill="#e5e5ea" /><rect x="46" y="10" width="110" height="17" rx="8" fill="#e5e5ea" /><rect x="420" y="9" width="66" height="18" rx="9" fill="#e5e5ea" /><rect x="500" y="9" width="66" height="18" rx="9" fill="#e5e5ea" /><rect x="580" y="9" width="66" height="18" rx="9" fill="#e5e5ea" /></g>
      <g className={on(done[1], s.fade)}>
        <path d="M64 66h676v62H64z" fill="#fff" />
        <circle cx="88" cy="97" r="18" fill="#2f9c95" /><path d="M80 103q8-12 16 0-8 6-16 0z" fill="#fff" />{[78, 85, 92, 99].map((x, i) => <circle key={x} cx={x} cy={i % 3 ? 88 : 92} r="3" fill="#fff" />)}
        <text x="116" y="105" fontSize="23" fontWeight="600" fill="#2c2a4a">Puddle &amp; Paw</text>
        <rect x="508" y="78" width="222" height="38" rx="19" fill="#2f9c95" /><text x="619" y="104" textAnchor="middle" fontSize="20" fontWeight="600" fill="#fff">Open today, 9 to 5</text>
      </g>
      <rect x="64" y="134" width="672" height="186" rx="14" fill="#d3d4da" />
      <path d="M64 268l110-70 90 60 66-36 130 98H78q-14 0-14-14z" fill="#bfc1ca" /><circle cx="390" cy="180" r="20" fill="#e9eaee" />
      <g fill="#eceef2"><rect x="500" y="176" width="200" height="22" rx="11" /><rect x="500" y="210" width="150" height="22" rx="11" /></g>
      <g className={on(done[0], s.fade)}>
        <rect x="64" y="134" width="672" height="186" rx="14" fill="#8fd6cf" />
        <path d="M64 270q160-50 330-16t342-20v72q0 14-14 14H78q-14 0-14-14z" fill="#5fb07a" />
        <Figure x={180} y={314} size={1.24} skin="#c98d66" hair="#3a2430" top="#f0623f" legs="#2c2a4a" bun />
        <g transform="translate(262 312)">
          <ellipse cx="26" cy="2" rx="52" ry="6" fill="#000" opacity=".15" />
          <path d="M-14-46q40-16 72 0 10 6 8 20L60 0H48l-4-22H10L6 0H-6z" fill="#b9743c" />
          <path d="M60-42q22-4 20-26" fill="none" stroke="#b9743c" strokeWidth="9" strokeLinecap="round" />
          <circle cx="-16" cy="-62" r="23" fill="#c98546" /><path d="M-4-82q20 2 14 30-16 2-18-16zM-28-82q-20 2-14 30 14 0 17-16z" fill="#8a5228" />
          <ellipse cx="-19" cy="-53" rx="12" ry="9" fill="#f3dcc0" /><circle cx="-19" cy="-58" r="4.5" fill="#22171a" /><circle cx="-26" cy="-68" r="2.8" fill="#22171a" /><circle cx="-10" cy="-68" r="2.8" fill="#22171a" />
          <path d="M-25-50q6 6 12 0" fill="none" stroke="#22171a" strokeWidth="2.2" strokeLinecap="round" /><path d="M-22-46h7v8q-3 4-7 0z" fill="#f2789b" />
        </g>
        <text x="420" y="208" fontSize="33" fontWeight="600" fill="#173f46">Every dog leaves</text><text x="420" y="246" fontSize="33" fontWeight="600" fill="#173f46">happy.</text>
      </g>
      {["#f2789b", "#5b8fd6", "#ffcf5c"].map((c, i) => (
        <g key={c} transform={`translate(${64 + i * 136} 336)`}><rect width="122" height="140" rx="12" fill={c} opacity=".35" /><circle cx="61" cy="52" r="28" fill={c} /><path d="M49 60q12-18 24 0-12 9-24 0z" fill="#fff" /><rect x="20" y="96" width="82" height="11" rx="5.5" fill="#2c2a4a" opacity=".75" /><rect x="34" y="115" width="54" height="9" rx="4.5" fill="#2c2a4a" opacity=".35" /></g>
      ))}
      <rect x="478" y="336" width="258" height="140" rx="12" fill="#eeeef2" />
      {Array.from({ length: 14 }, (_, i) => <rect key={i} x={490 + (i % 2) * 122} y={346 + Math.floor(i / 2) * 17.6} width="112" height="11" rx="4" fill="#cfd0d8" />)}
      <g className={on(done[2], s.fade)}>
        <rect x="478" y="336" width="258" height="140" rx="12" fill="#2c2a4a" />
        {["Your dog's name", "A day that works", "How to reach you"].map((t, i) => <g key={t}><rect x="492" y={346 + i * 29} width="230" height="25" rx="7" fill="#fff" /><text x="504" y={364 + i * 29} fontSize="15" fill="#55575f">{t}</text></g>)}
        <rect x="492" y="436" width="230" height="31" rx="15.5" fill="#f0623f" /><text x="607" y="457" textAnchor="middle" fontSize="17" fontWeight="600" fill="#fff">Book a bath</text>
      </g>
    </>
  );
}

/* Managed services: every office on one map */
function Offices({ done }: ArtProps) {
  const places: { x: number; y: number; wall: string; roof: string; name: string; mark: string; item?: number }[] = [
    { x: 136, y: 168, wall: "#8fd6cf", roof: "#3f8f8c", name: "Dentist", mark: "M-9-12q9 5 18 0 7 10 0 16-3 12-5 12-3 0-4-9-1 9-4 9-2 0-5-12-7-6 0-16z", item: 0 },
    { x: 400, y: 128, wall: "#ffb9a3", roof: "#d9673a", name: "Florist", mark: "M0 14V0M0-2q-12 2-11-11 11 0 11 11zM0-2q12 2 11-11-11 0-11 11z" },
    { x: 664, y: 168, wall: "#e6c98f", roof: "#9c6330", name: "Law office", mark: "M-14-8h28M0-12v24M-8 12H8M-14-8l-5 12h10zM14-8 9 4h10z", item: 1 },
    { x: 92, y: 322, wall: "#c5b3f2", roof: "#7d5bd0", name: "Gym", mark: "M-10 0h20M-10-8v16M10-8v16M-15-4v8M15-4v8" },
    { x: 708, y: 290, wall: "#a8d69b", roof: "#4f8a50", name: "Vet", mark: "M0-10v20M-10 0h20" },
    { x: 158, y: 466, wall: "#f7d774", roof: "#c9932a", name: "Builder", mark: "M-12 6h24M-9 4q0-14 9-14T9 4" },
    { x: 400, y: 486, wall: "#f2a6c0", roof: "#b8456e", name: "Salon", mark: "M-10-10 8 8M10-10-8 8M-10 11a3 3 0 1 0 .1 0M10 11a3 3 0 1 0 .1 0" },
    { x: 664, y: 448, wall: "#9cc4f0", roof: "#3f6fb0", name: "School", mark: "M-14-3 0-10l14 7L0 4zM-8 1v8q8 5 16 0V1", item: 2 },
  ];
  return (
    <>
      <path d="M0 0h800v520H0z" fill="#241a47" />
      <path d="M0 120q200-70 420-20t380-50v470H0z" fill="#2e2258" /><path d="M0 330q240-90 460-30t340-50v270H0z" fill="#392b69" />
      {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 97 + 30) % 800} cy={(i * 41) % 96 + 8} r={i % 3 ? 1.6 : 2.6} fill="#fff" opacity=".7" />)}
      {places.map((p) => {
        const d = `M400 300Q${(p.x + 400) / 2 + (p.y < 300 ? 20 : -20)} ${(p.y + 250) / 2} ${p.x} ${p.y - 24}`;
        const ok = p.item === undefined || done[p.item];
        return (
          <g key={p.name} fill="none" strokeLinecap="round">
            <path d={d} stroke="#ff7d6b" strokeWidth="5" strokeDasharray="3 13" />
            <path className={on(ok, s.fade)} d={d} stroke="#392b69" strokeWidth="7" />
            <path className={on(ok, s.fade)} d={d} stroke="#5fd6b4" strokeWidth="4.5" />
            <path className={on(ok, s.pulse)} d={d} stroke="#fff" strokeWidth="6" strokeDasharray="1 74" />
          </g>
        );
      })}
      {places.map((p) => {
        const ok = p.item === undefined || done[p.item];
        return (
          <g key={p.name} transform={`translate(${p.x} ${p.y})`}>
            <ellipse cy="4" rx="62" ry="9" fill="#000" opacity=".25" />
            <path d="M-50-58H50V2H-50z" fill={p.wall} /><path d="M26-58h24V2H26z" fill="#000" opacity=".12" />
            <path d="M-58-58l14-24h88l14 24z" fill={p.roof} />
            <circle cy="-70" r="21" fill="#fff" /><path d={p.mark} transform="translate(0 -71) scale(.82)" fill="none" stroke={p.roof} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M-40-42h22v20h-22zM-10-42h22v20h-22z" fill="#2a2147" /><path d="M22-42h18V2H22z" fill={p.roof} />
            <path className={on(ok, s.fade)} d="M-40-42h22v20h-22zM-10-42h22v20h-22z" fill="#ffe08a" />
            <text y="24" textAnchor="middle" fontSize="18" fontWeight="500" fill="#fff">{p.name}</text>
          </g>
        );
      })}
      <g transform="translate(400 318)">
        <circle cy="-30" r="82" fill="#5fd6b4" opacity=".14" /><circle cy="-30" r="62" fill="#5fd6b4" opacity=".2" />
        <path d="M-64 6h128v12H-64z" fill="#8a5a3c" /><path d="M-54 18h9v26h-9zM45 18h9v26h-9z" fill="#6a4530" />
        <Figure x={0} y={44} size={0.98} skin="#c98d66" hair="#2a1a22" top="#5fd6b4" legs="#1b1438" />
        <path d="M-64 6h128v12H-64z" fill="#8a5a3c" /><path d="M-52-30h38v28h-38zM14-30h38v28H14z" fill="#1b1438" /><path d="M-48-26h30v20h-30zM18-26h30v20H18z" fill="#8fe8cf" /><path d="M-38-2h10v8h-10zM28-2h10v8H28z" fill="#1b1438" />
        <path d="M-13-62q0-15 13-15t13 15" fill="none" stroke="#fff" strokeWidth="3.5" /><rect x="-17" y="-66" width="7" height="12" rx="3" fill="#fff" />
      </g>
    </>
  );
}

const ART = { dock: Dock, week: Week, drawing: Drawing, site: Site, offices: Offices };

export default function Art({ board, done, label, tag }: { board: BoardId; done: Done; label: string; tag: string }) {
  const Picture = ART[board];
  return (
    <svg className={s.art} viewBox="0 0 800 520" role="img" aria-label={label}>
      <Picture done={done} id={`${tag}-${board}-`} />
    </svg>
  );
}

// The small marks on the menu.
const MARKS: Record<BoardId | "yours", string> = {
  dock: "M2 6h15v13H2zM17 11h5l4 5v3h-9M7 23a2.5 2.5 0 1 0 .1 0M20 23a2.5 2.5 0 1 0 .1 0",
  week: "M4 6h20v18H4zM4 12h20M10 3v5M18 3v5M10 17h4",
  drawing: "M2 20h24M4 20Q14 2 24 20M9 20v-7M14 20v-9M19 20v-7",
  site: "M3 5h22v18H3zM3 11h22M7 15h7v5H7zM18 15h4",
  offices: "M14 11v6M14 14H5M14 14h9M14 4a3.5 3.5 0 1 0 .1 0M14 17a3.5 3.5 0 1 0 .1 0M4 12.500a2 2 0 1 0 .1 0M24 12.500a2 2 0 1 0 .1 0",
  yours: "M14 5v18M5 14h18",
};

export function Mark({ name }: { name: BoardId | "yours" }) {
  return (
    <svg className={s.mark} viewBox="0 0 28 28" aria-hidden="true">
      <path d={MARKS[name]} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
