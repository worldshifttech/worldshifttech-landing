"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  act, canSend, cases, days, goals, isLow, item, level, load, needs, NEXT, NOW, onTruck, open, PAST, PEOPLE, POINTS, short, START, STEPS, STREAK, TARGET, waiting,
} from "./data";
import type { Act, Order, State, Truck } from "./data";
import Yard from "./Yard";
import s from "./distribution.module.css";

// A working dashboard for a made-up distributor. The game sits on top of real work: loading, sending and reordering earn
// points for the whole team, and every number is worked out from the same lists. Nothing is saved: a reload starts over.

type View = "today" | "orders" | "trucks" | "stock" | "team";
type Do = (a: Act) => void;
const VIEWS: { id: View; name: string; icon: string }[] = [
  { id: "today", name: "Today", icon: "M4 12 12 5l8 7M6 11v8h12v-8" },
  { id: "orders", name: "Orders", icon: "M6 4h12v16H6zM9 9h6M9 13h6" },
  { id: "trucks", name: "Trucks", icon: "M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a1.500 1.500 0 1 0 .1 0M17 19a1.500 1.500 0 1 0 .1 0" },
  { id: "stock", name: "Stock", icon: "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8" },
  { id: "team", name: "Team", icon: "M9 11a3 3 0 1 0-.1 0M3 19q0-5 6-5t6 5M16 11a2.500 2.500 0 1 0-.1 0M17 14q4 0 4 5" },
];
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const big = (n: number) => n.toLocaleString("en-US");
const Face = ({ name }: { name: string }) => (
  <span className={s.face} style={{ background: PEOPLE.find((p) => p.name === name)?.color }} aria-hidden="true">{name[0]}</span>
);

function Meter({ now, of, over = false }: { now: number; of: number; over?: boolean }) {
  return (
    <span className={`${s.meter} ${over ? s.over : ""}`}><i style={{ width: `${Math.min(100, (now / of) * 100)}%` }} /></span>
  );
}

/* The next thing to do with an order, as a button. */
function Step({ state, order, run }: { state: State; order: Order; run: Do }) {
  if (order.status >= 3) return <span className={s.ok}>{order.status === 4 ? "On its way" : "On the truck"}</span>;
  if (order.day === 1) return <span className={s.later}>Tomorrow</span>;
  if (short(state, order).length) return null;
  return <button type="button" className={s.small} onClick={() => run({ do: "step", order: order.id })}>{NEXT[order.status]}</button>;
}

function Level({ state }: { state: State }) {
  const l = level(state.points);
  const allSent = state.trucks.every((t) => t.sent);
  const days = STREAK + (allSent ? 1 : 0);
  return (
    <section className={s.level} aria-label="Team level">
      <div className={s.badge} key={l.level}><small>Level</small><b>{l.level}</b></div>
      <div className={s.climb}>
        <p><strong>{big(l.to - state.points)} points</strong> to level {l.level + 1}. That&apos;s {l.prize}.</p>
        <Meter now={state.points - l.from} of={l.to - l.from} />
      </div>
      <div className={s.streak}>
        <p><strong>{days} days</strong> with every truck on time</p>
        <span aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => <i key={i} className={s.hit} />)}
          <i className={allSent ? s.hit : s.pending} />
        </span>
      </div>
    </section>
  );
}

function Chart({ state }: { state: State }) {
  const [at, setAt] = useState<number | null>(null);
  const sent = state.trucks.filter((t) => t.sent).reduce((n, t) => n + load(state, t.id), 0);
  const bars = [...PAST, { day: "Today", cases: sent }];
  const top = 480;
  const shown = bars[at ?? bars.length - 1];
  return (
    <section className={s.card}>
      <div className={s.head}>
        <h3>Cases out the door</h3>
        <p><strong>{shown.cases}</strong> {shown.day === "Today" ? "so far today" : `on ${shown.day}`}</p>
      </div>
      <div className={s.chart} onPointerLeave={() => setAt(null)}>
        <span className={s.target} style={{ bottom: `${(TARGET / top) * 100}%` }}><em>Goal {TARGET}</em></span>
        {bars.map((b, i) => (
          <button type="button" key={b.day} aria-label={`${b.day}: ${b.cases} cases`} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)} onBlur={() => setAt(null)}>
            <i className={i === bars.length - 1 ? s.now : ""} style={{ height: `${(b.cases / top) * 100}%` }} />
          </button>
        ))}
      </div>
      <div className={s.axis} aria-hidden="true">{bars.map((b) => <span key={b.day}>{b.day === "Today" ? "Today" : b.day.slice(0, 3)}</span>)}</div>
    </section>
  );
}

function Today({ state, go }: { state: State; go: (view: View, order?: number) => void }) {
  const list = needs(state);
  const all = goals(state);
  return (
    <>
      <Yard state={state} onTruck={() => go("trucks")} />
      <Level state={state} />
      <div className={s.two}>
        <section className={s.card}>
          <h3>{list.length ? `${plural(list.length, "thing")} ${list.length === 1 ? "needs" : "need"} you` : "Nothing needs you right now"}</h3>
          {list.length ? (
            <ul className={s.needs}>
              {list.map((n) => (
                <li key={n.key}>
                  <div><strong>{n.title}</strong><p>{n.why}</p></div>
                  <button type="button" className={s.small} onClick={() => go(n.go.view, n.go.order)}>{n.button}</button>
                </li>
              ))}
            </ul>
          ) : (
            <p>{state.trucks.every((t) => t.sent) ? "All four trucks are out. Nice work, everybody." : "Keep loading. The next truck is on the Trucks page."}</p>
          )}
        </section>
        <div className={s.col}>
          <section className={s.card}>
            <h3>Today&apos;s goals</h3>
            <ul className={s.goals}>
              {all.map((g) => (
                <li key={g.name} className={g.now >= g.of ? s.met : ""}>
                  <span>{g.name}</span><b>{g.now >= g.of ? "Done" : `${g.now} of ${g.of}`}</b>
                  <Meter now={g.now} of={g.of} />
                </li>
              ))}
            </ul>
          </section>
          <Chart state={state} />
        </div>
      </div>
    </>
  );
}

type Col = "customer" | "truck" | "cases" | "who" | "status";
const COLS: { id: Col; name: string }[] = [
  { id: "customer", name: "Customer" }, { id: "truck", name: "Truck" }, { id: "cases", name: "Cases" }, { id: "who", name: "Who" }, { id: "status", name: "Step" },
];

function Orders({ state, run, show }: { state: State; run: Do; show: (id: number) => void }) {
  const [tab, setTab] = useState<"today" | "fix" | "tomorrow">("today");
  const [find, setFind] = useState("");
  const [sort, setSort] = useState<{ by: Col; up: boolean }>({ by: "truck", up: true });
  const over = (o: Order) => load(state, o.truck) > state.trucks[o.truck - 1].holds;
  const isFix = (o: Order) => o.day === 0 && o.status < 4 && (short(state, o).length > 0 || over(o));
  const tabs = {
    today: state.orders.filter((o) => o.day === 0),
    fix: state.orders.filter(isFix),
    tomorrow: state.orders.filter((o) => o.day === 1),
  };
  const key = (o: Order) => (sort.by === "cases" ? cases(o) : o[sort.by]);
  const rows = tabs[tab]
    .filter((o) => `${o.customer} ${o.id} ${o.who}`.toLowerCase().includes(find.trim().toLowerCase()))
    .sort((a, b) => {
      const [x, y] = [key(a), key(b)];
      return (x < y ? -1 : x > y ? 1 : a.id - b.id) * (sort.up ? 1 : -1);
    });
  return (
    <section className={s.card}>
      <div className={s.tools}>
        <div className={s.tabs} role="group" aria-label="Which orders">
          {([["today", "Today"], ["fix", "Needs a fix"], ["tomorrow", "Tomorrow"]] as const).map(([id, name]) => (
            <button type="button" key={id} aria-pressed={tab === id} onClick={() => setTab(id)}>{name} <b>{tabs[id].length}</b></button>
          ))}
        </div>
        <input id="find-order" type="search" placeholder="Find a customer or order" aria-label="Find a customer or order" value={find} onChange={(e) => setFind(e.target.value)} />
      </div>
      {rows.length ? (
        <table className={s.orders}>
          <thead>
            <tr>
              {COLS.map((c) => (
                <th key={c.id} aria-sort={sort.by === c.id ? (sort.up ? "ascending" : "descending") : "none"}>
                  <button type="button" onClick={() => setSort({ by: c.id, up: sort.by === c.id ? !sort.up : true })}>
                    {c.name}<i aria-hidden="true">{sort.by === c.id ? (sort.up ? "\u2191" : "\u2193") : ""}</i>
                  </button>
                </th>
              ))}
              <th><span className={s.hide}>Next step</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id}>
                <td><button type="button" className={s.name} onClick={() => show(o.id)}>{o.customer}</button><small>{o.id}</small></td>
                <td data-l="Truck">{o.truck}{isFix(o) && over(o) && <em className={s.bad}>Over</em>}</td>
                <td data-l="Cases">{cases(o)}{short(state, o).length > 0 && o.day === 0 && <em className={s.bad}>Short</em>}</td>
                <td data-l="Who"><Face name={o.who} />{o.who}</td>
                <td data-l="Step"><span className={`${s.pill} ${s[`step${o.status}`]}`}>{STEPS[o.status]}</span></td>
                <td className={s.do}>
                  {o.day === 0 && short(state, o).length > 0
                    ? <button type="button" className={`${s.small} ${s.warn}`} onClick={() => show(o.id)}>Fix it</button>
                    : <Step state={state} order={o} run={run} />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className={s.none}>{find ? "No orders match that." : "Nothing here. That's a good thing."}</p>
      )}
    </section>
  );
}

function TruckCard({ state, truck, run, show }: { state: State; truck: Truck; run: Do; show: (id: number) => void }) {
  const list = onTruck(state, truck.id);
  const full = load(state, truck.id);
  const over = full > truck.holds;
  return (
    <section className={`${s.card} ${truck.sent ? s.gone : ""}`}>
      <div className={s.head}>
        <h3>Truck {truck.id}, {truck.route}</h3>
        <p>{truck.sent ? "On the road" : `Leaves ${truck.leaves}`}</p>
      </div>
      <p className={s.fill}><span>{truck.driver} is driving</span><b>{full} of {truck.holds} cases</b></p>
      <Meter now={full} of={truck.holds} over={over} />
      <ul className={s.ride}>
        {list.map((o) => (
          <li key={o.id}>
            <span className={`${s.dot} ${o.status >= 3 ? s.on : ""}`} aria-hidden="true">{o.status >= 3 ? "\u2713" : ""}</span>
            <button type="button" className={s.name} onClick={() => show(o.id)}>{o.customer}</button>
            <span>{cases(o)}</span>
            {over && o.status < 4 && (
              <select aria-label={`Move ${o.customer} to another truck`} value={o.truck} onChange={(e) => run({ do: "truck", order: o.id, truck: Number(e.target.value) })}>
                {state.trucks.filter((t) => !t.sent).map((t) => (
                  <option key={t.id} value={t.id}>{t.id === o.truck ? "Move to" : `Truck ${t.id}, room for ${Math.max(0, t.holds - load(state, t.id))}`}</option>
                ))}
              </select>
            )}
          </li>
        ))}
      </ul>
      {!truck.sent && (
        <div className={s.foot}>
          <button type="button" className={s.main} disabled={!canSend(state, truck)} onClick={() => run({ do: "send", truck: truck.id })}>Send truck {truck.id}</button>
          <span>{waiting(state, truck) || `+${POINTS.sent} for leaving on time`}</span>
        </div>
      )}
    </section>
  );
}

function StockView({ state, run }: { state: State; run: Do }) {
  const list = [...state.stock].sort((a, b) => days(a) - days(b));
  return (
    <section className={s.card}>
      <div className={s.head}><h3>What runs out first</h3><p>At the pace it&apos;s been selling</p></div>
      <ul className={s.stock}>
        {list.map((i) => (
          <li key={i.id}>
            <div><strong>{i.name}</strong><small>Aisle {i.aisle}, {i.on} cases</small></div>
            <div className={s.left}>
              <b className={isLow(i) ? s.badtext : ""}>{days(i) < 1 ? "Less than a day" : plural(Math.floor(days(i)), "day")}</b>
              <Meter now={Math.min(days(i), 14)} of={14} over={isLow(i)} />
            </div>
            {i.coming
              ? <span className={s.ok}>{i.coming} coming Thursday</span>
              : <button type="button" className={`${s.small} ${isLow(i) ? "" : s.plain}`} onClick={() => run({ do: "reorder", item: i.id })}>Reorder {i.perDay * 10}</button>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Team({ state, run, show }: { state: State; run: Do; show: (id: number) => void }) {
  return (
    <div className={s.two}>
      <section className={s.card}>
        <div className={s.head}><h3>Who has what</h3><p>Tap an order to hand it over</p></div>
        <ul className={s.people}>
          {PEOPLE.map((p) => {
            const mine = open(state, p.name);
            return (
              <li key={p.name}>
                <Face name={p.name} />
                <div>
                  <strong>{p.name}</strong><small>{p.does}</small>
                  {mine.length ? (
                    <p>{mine.map((o) => <button type="button" key={o.id} className={s.chip} onClick={() => show(o.id)}>{o.customer}</button>)}</p>
                  ) : <p>Hands free. Could help somebody.</p>}
                </div>
                <button type="button" className={`${s.small} ${s.plain}`} onClick={() => run({ do: "thank", who: p.name })}>
                  {state.thanks[p.name] ? `Thanked ${state.thanks[p.name] > 1 ? `${state.thanks[p.name]} times` : ""}` : "Say thanks"}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
      <div className={s.col}>
        <section className={s.card}>
          <h3>How the team earns points</h3>
          <ul className={s.rules}>
            <li><span>A truck leaves on time</span><b>+{POINTS.sent}</b></li>
            <li><span>A problem gets fixed</span><b>+{POINTS.fixed}</b></li>
            <li><span>Something low gets reordered</span><b>+{POINTS.reordered}</b></li>
            <li><span>An order is loaded</span><b>+{POINTS.loaded}</b></li>
          </ul>
          <p>The points belong to everybody. Nobody is ranked.</p>
        </section>
        <section className={s.card}>
          <h3>What just happened</h3>
          <ul className={s.rules}>
            {state.log.slice(0, 6).map((l, i) => <li key={`${state.log.length - i}`}><span>{l.text}</span>{l.points > 0 && <b>+{l.points}</b>}</li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}

/* One order, opened up */
function Sheet({ state, order, run, close }: { state: State; order: Order; run: Do; close: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const missing = short(state, order);
  const some = order.lines.some((l) => item(state, l.item).on > 0);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    box.current?.focus({ preventScroll: true });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
      before?.focus?.({ preventScroll: true });
    };
  }, [close]);
  return (
    <div className={s.cover} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className={s.sheet} role="dialog" aria-modal="true" aria-label={`Order ${order.id}, ${order.customer}`} tabIndex={-1} ref={box}>
        <div className={s.head}>
          <div><h3>{order.customer}</h3><small>Order {order.id}, {order.day ? "for tomorrow" : "for today"}</small></div>
          <button type="button" className={`${s.small} ${s.plain}`} onClick={close}>Close</button>
        </div>
        <ol className={s.steps} aria-label={`Step: ${STEPS[order.status]}`}>
          {STEPS.map((name, i) => <li key={name} className={i < order.status ? s.past : i === order.status ? s.here : ""}>{name}</li>)}
        </ol>
        {order.note && <p className={s.note}>{order.note}</p>}
        <ul className={s.lines}>
          {order.lines.map((l) => {
            const i = item(state, l.item);
            const gap = missing.includes(l);
            return (
              <li key={l.item}>
                <div><strong>{i.name}</strong><small>Aisle {i.aisle}</small></div>
                <b>{l.qty}</b>
                {gap && <em className={s.bad}>{i.on} on the shelf</em>}
              </li>
            );
          })}
        </ul>
        {order.status < 4 && (
          <div className={s.pair}>
            <label htmlFor="order-who">Who<select id="order-who" value={order.who} onChange={(e) => run({ do: "who", order: order.id, who: e.target.value })}>{PEOPLE.map((p) => <option key={p.name}>{p.name}</option>)}</select></label>
            <label htmlFor="order-truck">Truck<select id="order-truck" value={order.truck} onChange={(e) => run({ do: "truck", order: order.id, truck: Number(e.target.value) })}>
              {state.trucks.filter((t) => !t.sent || order.day === 1).map((t) => <option key={t.id} value={t.id}>{t.id}, {t.route}</option>)}
            </select></label>
          </div>
        )}
        {missing.length > 0 && order.day === 0 ? (
          <button type="button" className={s.main} disabled={!some} onClick={() => run({ do: "split", order: order.id })}>
            Send {order.lines.reduce((n, l) => n + Math.min(l.qty, item(state, l.item).on), 0)} today, the rest tomorrow
          </button>
        ) : order.status < 3 && order.day === 0 ? (
          <button type="button" className={s.main} onClick={() => run({ do: "step", order: order.id })}>{NEXT[order.status]}</button>
        ) : (
          <p className={s.ok}>{order.day ? "Nothing to do until tomorrow." : order.status === 4 ? "On its way." : `On truck ${order.truck}.`}</p>
        )}
      </div>
    </div>
  );
}

export default function Distribution({ onMenu }: { onMenu: () => void }) {
  const [past, setPast] = useState<State[]>([]);
  const [state, setState] = useState(START);
  const [view, setView] = useState<View>("today");
  const [shown, setShown] = useState<number | null>(null);
  const [said, setSaid] = useState<{ text: string; points: number; up: boolean } | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const order = state.orders.find((o) => o.id === shown);
  const count = useMemo(() => needs(state).length, [state]);

  const run: Do = (a) => {
    const next = act(state, a);
    if (next === state) return;
    setPast([...past, state]);
    setState(next);
    setSaid({ ...next.log[0], up: level(next.points).level > level(state.points).level });
  };
  const undo = () => {
    const last = past[past.length - 1];
    if (!last) return;
    setState(last);
    setPast(past.slice(0, -1));
    setSaid(null);
    if (shown && !last.orders.some((o) => o.id === shown)) setShown(null);
  };
  const go = (to: View, id?: number) => {
    setView(to);
    setShown(id ?? null);
    top.current?.scrollIntoView({ block: "start" });
  };
  const close = useCallback(() => setShown(null), []);

  return (
    <div className={s.app} ref={top}>
      <header className={s.top}>
        <button type="button" className={s.menu} onClick={onMenu}>Menu</button>
        <div><h2>Fernhollow Supply</h2><p>{NOW.day}, {NOW.time}</p></div>
        <p className={s.points} title="Team points"><b key={state.points}>{big(state.points)}</b> points</p>
      </header>
      <nav className={s.nav} aria-label="Dashboard">
        {VIEWS.map((v) => (
          <button type="button" key={v.id} aria-current={view === v.id ? "page" : undefined} onClick={() => go(v.id)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={v.icon} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {v.name}
            {v.id === "today" && count > 0 && <b>{count}</b>}
          </button>
        ))}
      </nav>
      <div className={s.body} key={view}>
        {view === "today" && <Today state={state} go={go} />}
        {view === "orders" && <Orders state={state} run={run} show={setShown} />}
        {view === "trucks" && <div className={s.trucks}>{state.trucks.map((t) => <TruckCard key={t.id} state={state} truck={t} run={run} show={setShown} />)}</div>}
        {view === "stock" && <StockView state={state} run={run} />}
        {view === "team" && <Team state={state} run={run} show={setShown} />}
      </div>
      {order && <Sheet state={state} order={order} run={run} close={close} />}
      <div className={s.said} role="status">
        {said && (
          <p key={state.log.length} className={said.up ? s.up : ""}>
            <span>{said.up ? `Level ${level(state.points).level}! Friday lunch for everyone.` : `${said.text}.`}</span>
            {said.points > 0 && <b>+{said.points}</b>}
            <button type="button" onClick={undo}>Undo</button>
          </p>
        )}
      </div>
    </div>
  );
}
