import { canSend, cases, load, onTruck } from "./data";
import type { State } from "./data";
import s from "./distribution.module.css";

// The yard is a live picture of the day: each box is about six cases, solid once it's loaded. A truck drives off when it's sent.

const BOX = 6;
const TONES = ["#d89b5b", "#c98546", "#6f9f6a", "#e0b070", "#b9743c"];

export default function Yard({ state, onTruck: pick }: { state: State; onTruck: () => void }) {
  return (
    <section className={s.yard} aria-label="The yard right now">
      <svg viewBox="0 0 1200 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0 0h1200v250H0z" fill="#bfe0ea" /><circle cx="1090" cy="54" r="30" fill="#fff3c4" />
        <path d="M0 110q170-70 380-24t430-20 390 10v174H0z" fill="#9cc79a" /><path d="M0 150q260-50 560-14t640-16v130H0z" fill="#6fa873" />
        <path d="M0 196h1200v54H0z" fill="#d9d0bd" /><path d="M0 196h1200v5H0z" fill="#b5aa95" />
        <path d="M0 232h1200" stroke="#f2b53a" strokeWidth="6" strokeDasharray="30 22" />
      </svg>
      <div className={s.bays}>
        {state.trucks.map((t, n) => {
          const list = onTruck(state, t.id);
          const on = list.filter((o) => o.status >= 3).reduce((sum, o) => sum + cases(o), 0);
          const all = load(state, t.id);
          const slots = Math.round(t.holds / BOX);
          const cols = Math.ceil(slots / 4);
          return (
            <button type="button" key={t.id} onClick={pick} aria-label={`Truck ${t.id}, ${t.route}: ${t.sent ? "on the road" : `${on} of ${all} cases loaded, leaves ${t.leaves}`}`}>
              <span><b>Truck {t.id}</b>{t.sent ? "On the road" : canSend(state, t) ? "Ready to go" : t.leaves}</span>
              <svg viewBox="0 0 236 128" className={t.sent ? s.drive : ""} aria-hidden="true">
                <ellipse cx="116" cy="122" rx="112" ry="5" fill="#000" opacity=".2" />
                <path d="M4 6h168v104H4z" fill="#fbf6ea" /><path d="M10 12h156v92H10z" fill="#24443a" />
                <path d="M176 44h20q6 0 9 6l17 32v28h-46z" fill={["#2f6fb0", "#c4512d", "#7a4fb0", "#1f7a6d"][n]} /><path d="M184 53h11l13 26h-24z" fill="#d6ebf0" />
                <path d="M4 104h220v9H4z" fill="#2b3330" />
                {[36, 70, 198].map((x) => <g key={x}><circle cx={x} cy="113" r="13" fill="#1d2422" /><circle cx={x} cy="113" r="5" fill="#cfcfc8" /></g>)}
                {Array.from({ length: slots }, (_, i) => {
                  const w = 152 / cols;
                  const x = 12 + Math.floor(i / 4) * w;
                  const y = 82 - (i % 4) * 22.5;
                  if (i * BOX < on) return <rect key={i} className={s.box} x={x + 0.8} y={y} width={w - 1.6} height="21" rx="2" fill={TONES[(i * 3 + n) % 5]} />;
                  if (i * BOX < all) return <rect key={i} x={x + 1.8} y={y + 1} width={w - 3.6} height="19" rx="2" fill="none" stroke="#d8c9a4" strokeWidth="1.6" strokeDasharray="4 3" />;
                  return null;
                })}
              </svg>
            </button>
          );
        })}
      </div>
    </section>
  );
}
