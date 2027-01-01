import type { PersonId } from "./people";
import s from "./play.module.css";

// Three drawn places. `done` is how many decisions are made, 0 to 3, and the place changes with each one.
// All the movement is in the stylesheet, and it's off for anyone who asks their device for less motion.

const on = (yes: boolean, ...names: string[]) => [...names, yes ? s.on : ""].join(" ");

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

function Van({ x, y, size = 1, body, trim, mark }: { x: number; y: number; size?: number; body: string; trim: string; mark: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <ellipse cx="66" cy="2" rx="76" ry="6" fill="#000" opacity=".18" />
      <path d="M0-10v-54q0-8 8-8h80q6 0 10 5l20 25 14 6q5 2 5 8v18z" fill={body} />
      <path d="M0-26h137v16h-137z" fill={trim} />
      <path d="M90-62h6l16 20h-22z" fill="#cfe6ea" />
      <path d="M90-62h3l10 20h-13z" fill="#fff" opacity=".45" />
      <path d={mark} fill={trim} transform="translate(44 -48)" />
      <circle cx="28" cy="-8" r="12" fill="#22222b" /><circle cx="28" cy="-8" r="5" fill="#c9c9cf" />
      <circle cx="106" cy="-8" r="12" fill="#22222b" /><circle cx="106" cy="-8" r="5" fill="#c9c9cf" />
      <circle cx="134" cy="-22" r="4" fill="#fff1b8" />
    </g>
  );
}

const LOAF = "M-18 8v-10q-6-10 8-12h20q14 2 8 12v10z";
const FLAME = "M0-16q14 14 9 24-9 9-18 0-4-9 3-14 2 4 4 4 3-7 2-14z";

function Bakery({ done, id }: { done: number; id: string }) {
  const shops = [
    { x: 455, wall: "#d98f6c", awning: "#b8432a" },
    { x: 567, wall: "#8fb0a6", awning: "#2f6b66" },
    { x: 679, wall: "#e2b75f", awning: "#8c3b52" },
  ];
  return (
    <>
      <defs>
        <linearGradient id={`${id}a`} x2="0" y2="1"><stop stopColor="#2b2a5c" /><stop offset="1" stopColor="#8a5a86" /></linearGradient>
        <linearGradient id={`${id}b`} x2="0" y2="1"><stop stopColor="#5d4f93" /><stop offset="1" stopColor="#f19a7e" /></linearGradient>
        <linearGradient id={`${id}c`} x2="0" y2="1"><stop stopColor="#8fa3d1" /><stop offset="1" stopColor="#ffd08a" /></linearGradient>
        <linearGradient id={`${id}d`} x2="0" y2="1"><stop stopColor="#79bfe0" /><stop offset="1" stopColor="#ffeec2" /></linearGradient>
      </defs>
      <path fill={`url(#${id}a)`} d="M0 0h800v400H0z" />
      <path className={on(done > 0, s.fade)} fill={`url(#${id}b)`} d="M0 0h800v400H0z" />
      <path className={on(done > 1, s.fade)} fill={`url(#${id}c)`} d="M0 0h800v400H0z" />
      <path className={on(done > 2, s.fade)} fill={`url(#${id}d)`} d="M0 0h800v400H0z" />
      <g className={s.sun} style={{ transform: `translateY(${-done * 62}px)` }}>
        <circle cx="610" cy="318" r="86" fill="#ffe9a8" opacity=".35" />
        <circle cx="610" cy="318" r="48" fill="#fff3c9" />
      </g>
      <path d="M0 300q120-70 250-20t260-20q150-50 290 20v160H0z" fill="#a46f8d" />
      <path d="M340 340q150-60 290-20t170-10v120H340z" fill="#75557a" />
      {shops.map((shop, i) => (
        <g key={shop.x} transform={`translate(${shop.x} 404)`}>
          <path d="M0-112 50-142 100-112V0H0z" fill={shop.wall} />
          <path d="M0-112 50-142 100-112V0H62V-112z" fill="#3a1f3a" opacity=".12" />
          <path d="M12-62h44v40h-44z" fill="#3a2f4d" /><path d="M66-62h22V0H66z" fill="#3a2f4d" />
          <path className={on(done > i, s.fade)} d="M12-62h44v40h-44z" fill="#ffd978" />
          <path className={on(done > i, s.fade)} d="M66-62h22V0H66z" fill="#ffe7a6" />
          <circle cx="50" cy="-106" r="9" fill="#3a2f4d" />
          <circle className={on(done > i, s.fade)} cx="50" cy="-106" r="9" fill="#ffe7a6" />
          <g className={on(done > i, s.fade)}><path d={LOAF} transform="translate(34 -34) scale(.7)" fill="#b9672c" /></g>
          <g className={on(done > i, s.awning)}>
            <path d="M4-80h92l8 22h-108z" fill={shop.awning} />
            <path d="M22-80h16l-3 22h-18zM58-80h16l5 22h-18z" fill="#fff" opacity=".8" />
          </g>
        </g>
      ))}
      <path d="M0 396h800v164H0z" fill="#56465f" />
      <path d="M0 396h800v12H0z" fill="#c9b3ab" />
      <path d="M0 492h800v5H0z" fill="#8c7a8a" opacity=".5" />
      <g transform="translate(24 404)">
        <path d="M280-236h44v60h-44z" fill="#7a2d1e" />
        <g className={s.steam}><path d="M302-250q-16-22 2-42t-2-44" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" opacity=".5" /></g>
        <path d="M0-190h360V0H0z" fill="#c2583a" />
        <path d="M300-190h60V0h-60z" fill="#8f3a26" />
        <path d="M-10-206h380v22H-10z" fill="#f6e3c3" />
        <path d="M22-122h150v86H22z" fill="#ffd978" /><path d="M22-122h150v20H22z" fill="#ffeeb5" />
        <path d="M94-122h6v86h-6z" fill="#7a2d1e" />
        {[46, 74, 124, 152].map((x) => <path key={x} d={LOAF} transform={`translate(${x} -46) scale(.78)`} fill="#a9561f" />)}
        <path d="M14-140h166l12 26H2z" fill="#fff6e4" />
        <path d="M14-140h28l-6 26H2zM70-140h28l-1 26H66zM126-140h28l8 26h-32z" fill="#2f6b66" />
        <path d="M206-118h74V0h-74z" fill="#7a2d1e" /><path d="M214-110h58V0h-58z" fill="#ffd978" />
        <rect x="42" y="-178" width="110" height="30" rx="6" fill="#2f2140" />
        <path d={LOAF} transform="translate(97 -160) scale(.95)" fill="#f2b765" />
      </g>
      <Figure x={268} y={424} size={1.08} skin="#b87850" hair="#2a1a22" top="#2f6b66" legs="#2f2140" apron="#fff6e4" bun />
      <g className={on(done > 2, s.fade)}>
        <Figure x={446} y={424} size={0.72} skin="#e3b08c" hair="#6a3d22" top="#33406e" legs="#232a4c" />
        <Figure x={556} y={428} size={0.74} skin="#6f432c" hair="#17121a" top="#ffc861" legs="#8c3b52" bun />
        <Figure x={586} y={427} size={0.5} skin="#6f432c" hair="#17121a" top="#d8597c" legs="#33406e" />
        <Figure x={672} y={425} size={0.72} skin="#c98d66" hair="#e9e4e0" top="#2f6b66" legs="#47201a" />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} className={on(done > i, s.drive)}>
          <Van x={330 - i * 158} y={470 + i * 32} size={1.02 + i * 0.06} body="#fff6e4" trim={["#b8432a", "#2f6b66", "#8c3b52"][i]} mark={LOAF} />
        </g>
      ))}
    </>
  );
}

// Scattered by hand-picked steps, so the snow never lines up and the server and browser draw the same flakes.
const FLAKES = Array.from({ length: 40 }, (_, i) => [
  Math.round(i * 20 + ((i * i * 7) % 17)),
  Math.round((i * 211 + ((i * i * 53) % 190)) % 560),
]);

function Repair({ done, id }: { done: number; id: string }) {
  const homes = [
    { x: 60, y: 420, k: 1.16, wall: "#b75b4b", dark: "#8c4038", door: "#2e5261" },
    { x: 322, y: 384, k: 0.98, wall: "#d7a95d", dark: "#a97c3b", door: "#7d3a35" },
    { x: 560, y: 424, k: 1.12, wall: "#7fa3a3", dark: "#587c80", door: "#2d5fa3" },
  ];
  const stars = [[60, 50], [140, 96], [236, 40], [330, 84], [418, 36], [502, 92], [590, 48], [742, 70], [690, 128], [28, 130], [388, 132]];
  return (
    <>
      <defs>
        <linearGradient id={`${id}a`} x2="0" y2="1"><stop stopColor="#5d86a6" /><stop offset="1" stopColor="#f2b9a0" /></linearGradient>
        <linearGradient id={`${id}b`} x2="0" y2="1"><stop stopColor="#163a5a" /><stop offset="1" stopColor="#7a86ad" /></linearGradient>
      </defs>
      <path fill={`url(#${id}a)`} d="M0 0h800v420H0z" />
      <path className={s.slow} style={{ opacity: done / 3 }} fill={`url(#${id}b)`} d="M0 0h800v420H0z" />
      <g className={s.slow} style={{ opacity: done / 3 }} fill="#fff">
        {stars.map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i % 3 ? 2 : 3} />)}
      </g>
      <circle cx="668" cy="86" r="34" fill="#fff8e4" />
      <path d="M0 270 120 170l90 76 120-112 140 130 110-84 220 120v170H0z" fill="#8fa9bd" />
      <path d="m120 170-34 28 30-4 18 14 16-12zM330 134l-44 41 36-8 20 18 24-14zM580 180l-36 27 34-5 22 14z" fill="#f6fafc" />
      <path d="M0 340q190-76 400-26t400-20v270H0z" fill="#c3d6e2" />
      <path d="M0 396q210-50 430-16t370-6v190H0z" fill="#e9f2f6" />
      {[[22, 372, 1], [268, 352, 0.8], [516, 350, 0.8], [772, 372, 1.1]].map(([x, y, k]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
          <path d="M-5-8H5V8H-5z" fill="#4b3a3a" />
          <path d="M0-112 30-60H18l22 34H26L46-4h-92l20-22h-14l22-34h-12z" fill="#2f5d5f" />
          <path d="M0-112 14-87q-13 8-26-2zM22-54l12 20q-32 12-58-2l10-14q18 8 36-4z" fill="#f6fafc" />
        </g>
      ))}
      {homes.map((h, i) => (
        <g key={h.x} transform={`translate(${h.x} ${h.y}) scale(${h.k})`}>
          <path className={on(done > i, s.fade)} d="M-20 4q90-34 190-2 20 20-20 26-90 12-150 0-40-10-20-24z" fill="#ffd27a" opacity=".6" />
          <path d="M112-176h24v60h-24z" fill={h.dark} /><path d="M108-182h32v10h-32z" fill="#f6fafc" />
          <g className={on(done > i, s.fade)}><g className={s.steam}><path d="M124-194q-14-20 2-38t-2-38" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" opacity=".7" /></g></g>
          <path d="M0-104h160V0H0z" fill={h.wall} /><path d="M118-104h42V0h-42z" fill={h.dark} />
          <path d="M-14-98 80-172l94 74z" fill="#4a4257" />
          <path d="M-20-94 80-176l100 82q-8 8-16 0-8-8-16 0-9 7-18-2L80-136-4-94q-8 7-16 0z" fill="#f6fafc" />
          <path d="M18-78h46v44H18zM96-78h34v34H96z" fill="#26394d" />
          <path className={on(done > i, s.fade)} d="M18-78h46v44H18zM96-78h34v34H96z" fill="#ffc861" />
          <g className={on(done > i, s.fade)} fill="#7a4523">
            <circle cx="33" cy="-54" r="6" /><path d="M23-34q0-16 10-16t10 16z" />
            <circle cx="51" cy="-48" r="4.5" /><path d="M43-34q0-11 8-11t8 11z" />
          </g>
          <path d="M39-78h4v44h-4zM18-58h46v4H18zM111-78h4v34h-4z" fill={h.dark} />
          <path d="M70-48h22V0H70z" fill={h.door} /><circle cx="87" cy="-23" r="2" fill="#ffe7a6" />
          <path d="M-6-4q20-12 44-2 20-8 34 0 40-10 96 0v10H-6z" fill="#f6fafc" />
        </g>
      ))}
      <path d="M0 462q220-22 420-8t380-10v116H0z" fill="#8ba3b5" />
      <path d="M0 466q220-22 420-8t380-10v10q-180 24-380 12T0 480z" fill="#f6fafc" />
      <path d="M0 534q400-22 800-12v38H0z" fill="#f6fafc" />
      <g className={s.slide} style={{ transform: `translateX(${[0, 30, 290, 496][done]}px)` }}>
        <Van x={40} y={524} size={1.12} body="#2f7480" trim="#1d4f59" mark={FLAME} />
      </g>
      <Figure x={756} y={554} size={1.16} skin="#e3b08c" hair="#8f8a93" top="#d9673a" legs="#2b3350" />
      <g className={s.snow} fill="#fff" opacity=".85">
        {FLAKES.map(([x, y], i) => <circle key={x} cx={x} cy={y} r={2 + (i % 3)} />)}
        {FLAKES.map(([x, y], i) => <circle key={`b${x}`} cx={x} cy={y - 560} r={2 + (i % 3)} />)}
      </g>
    </>
  );
}

function Events({ done, id }: { done: number; id: string }) {
  const bulbs = Array.from({ length: 15 }, (_, i) => {
    const t = i / 14;
    return [40 + t * 720, 150 + Math.sin(t * Math.PI * 3) ** 2 * 46];
  });
  return (
    <>
      <defs>
        <linearGradient id={`${id}a`} x2="0" y2="1"><stop stopColor="#8cc7df" /><stop offset="1" stopColor="#f5efcf" /></linearGradient>
        <linearGradient id={`${id}b`} x2="0" y2="1"><stop stopColor="#4d4a8c" /><stop offset=".6" stopColor="#d5738c" /><stop offset="1" stopColor="#ffc387" /></linearGradient>
      </defs>
      <path fill={`url(#${id}a)`} d="M0 0h800v400H0z" />
      <path className={s.slow} style={{ opacity: [0, 0.3, 0.65, 1][done] }} fill={`url(#${id}b)`} d="M0 0h800v400H0z" />
      <g className={s.slow} style={{ transform: `translateY(${done * 46}px)` }}><circle cx="150" cy="130" r="40" fill="#fff1bd" /></g>
      <path d="M0 290q150-80 330-20t470-40v200H0z" fill="#7fae8b" />
      <path d="M0 340q230-60 440-14t360-30v264H0z" fill="#5f9a6a" />
      <path d="M0 396q260-50 480-14t320-10v188H0z" fill="#4b8458" />
      {[[52, 330, 1.2], [112, 340, 0.9], [742, 318, 1.3]].map(([x, y, k]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
          <path d="M-6-30H6V12H-6z" fill="#6a4a3a" />
          <path d="M0-120q40 0 38 42 14 46-38 50-52-4-38-50-2-42 38-42z" fill="#3c7550" />
          <path d="M6-116q32 6 30 38 14 40-30 48 20-40 0-86z" fill="#2f6044" />
        </g>
      ))}
      <g className={on(done === 0, s.fade)}>
        <path d="M190 424 620 424 700 470H120z" fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="4 16" strokeLinecap="round" />
        {[190, 620, 700, 120].map((x, i) => <path key={x} d={`M${x - 3} ${[424, 424, 470, 470][i] - 26}h6v28h-6z`} fill="#c2476b" />)}
      </g>
      <g className={on(done > 0, s.raise)}>
        <path d="M150 430h520v14H150z" fill="#000" opacity=".14" />
        <path d="M168 296h484v140H168z" fill="#e7d3cf" />
        <path className={on(done > 2, s.fade)} d="M168 296h484v140H168z" fill="#ffd98c" />
        {[168, 318, 496, 644].map((x) => <path key={x} d={`M${x} 286h9v150h-9z`} fill="#fff" />)}
        <path d="M410 142q-60 96-268 142-6 14 10 16h516q16-2 10-16-208-46-268-142z" fill="#fff8f2" />
        <path d="M410 142q-60 96-268 142-6 14 10 16h72q140-60 186-158zM410 142q-16 100-84 158h84zM410 142q40 100 104 158h76Q446 234 410 142z" fill="#d8597c" />
        <path d="M410 142q60 96 268 142 6 14-10 16h-78Q446 234 410 142z" fill="#000" opacity=".1" />
        <path d="M142 296q14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 30 0 14 18 26 0v-10H142z" fill="#fff8f2" />
        <path d="M407 112h6v34h-6z" fill="#fff" /><path d="M413 112l38 11-38 12z" fill="#ffc861" />
      </g>
      <g className={on(done > 1, s.rise)}>
        {[232, 392, 552].map((x) => (
          <g key={x} transform={`translate(${x} 452)`}>
            <ellipse cx="18" cy="8" rx="68" ry="9" fill="#000" opacity=".15" />
            <path d="M-36-26h-9l4 30h7zM72-26h9l-4 30h-7z" fill="#8a5a3c" />
            <path d="M-34-36h104l6 42H-40z" fill="#fff8f2" /><path d="M-34-36h104l2 9H-36z" fill="#f3dcd8" />
            <path d="M12-40h12v-10h-12z" fill="#4d8c9b" /><circle cx="12" cy="-56" r="8" fill="#ffc861" /><circle cx="24" cy="-58" r="8" fill="#e8728f" /><circle cx="18" cy="-66" r="7" fill="#fff" />
            <ellipse cx="-14" cy="-38" rx="12" ry="3.5" fill="#fff" stroke="#c9b3b0" /><ellipse cx="50" cy="-38" rx="12" ry="3.5" fill="#fff" stroke="#c9b3b0" />
          </g>
        ))}
      </g>
      <g className={on(done > 2, s.fade)}>
        <path d={`M${bulbs.map((b) => b.map((n) => n.toFixed(1)).join(" ")).join("L")}`} fill="none" stroke="#3a3357" strokeWidth="2.5" />
        {bulbs.map(([x, y]) => <g key={x}><circle cx={x} cy={y + 8} r="15" fill="#ffe7a6" opacity=".35" /><circle cx={x} cy={y + 8} r="6.5" fill="#fff3c9" /></g>)}
        <Figure x={330} y={526} size={0.98} skin="#8a5638" hair="#1e1620" top="#fff" legs="#fff" dress="#fff" bun />
        <Figure x={378} y={528} size={1.04} skin="#e3b08c" hair="#6a3d22" top="#33406e" legs="#232a4c" />
        <Figure x={560} y={524} size={0.96} skin="#c98d66" hair="#3a2430" top="#ffc861" legs="#8c3b52" bun />
        <Figure x={610} y={520} size={0.66} skin="#c98d66" hair="#3a2430" top="#4d8c9b" legs="#33406e" />
      </g>
      <Figure x={112} y={534} size={1.24} skin="#6f432c" hair="#17121a" top="#d8597c" legs="#2c2a4a" bun />
      <g transform="translate(128 462) rotate(-8)"><path d="M0-22h28V16H0z" fill="#8a5a3c" /><path d="M3-17h22V13H3z" fill="#fff" /><path d="M7-10h14M7-3h14M7 4h9" stroke="#8aa" strokeWidth="2" /></g>
    </>
  );
}

export default function Scene({ who, done, label, tag }: { who: PersonId; done: number; label: string; tag: string }) {
  const Place = { bakery: Bakery, repair: Repair, events: Events }[who];
  return (
    <svg className={s.scene} viewBox="0 0 800 560" preserveAspectRatio="xMidYMax slice" role="img" aria-label={label}>
      <Place done={done} id={`${tag}-${who}-`} />
    </svg>
  );
}
