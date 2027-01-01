// A made-up garden supply distributor on a made-up Tuesday. Nothing here comes from a real company.
// Everything on the dashboard is worked out from these lists, so the numbers always agree with each other.

export type ItemId = "soil" | "mulch" | "pots" | "hose" | "gloves" | "seed" | "feed" | "planters" | "lights";
export type Stock = { id: ItemId; name: string; aisle: string; on: number; perDay: number; coming: number };
export type Status = 0 | 1 | 2 | 3 | 4;
export type Line = { item: ItemId; qty: number };
export type Order = { id: number; customer: string; day: 0 | 1; truck: number; status: Status; who: string; lines: Line[]; note?: string };
export type Truck = { id: number; route: string; driver: string; leaves: string; minutes: number; holds: number; sent: boolean };

export const STEPS = ["To pick", "Picking", "Packed", "Loaded", "Sent"] as const;
export const NEXT: string[] = ["Start picking", "Mark packed", "Load it"];
export const NOW = { day: "Tuesday, March 9", time: "10:20 AM", minutes: 620 };
export const LOW_DAYS = 3;
export const TARGET = 400;

export const PEOPLE = [
  { name: "Omar", does: "Picks the heavy aisles", color: "#2f6fb0" },
  { name: "Ruth", does: "Picks and packs", color: "#a8456b" },
  { name: "Nia", does: "Picks and packs", color: "#7a4fb0" },
  { name: "Theo", does: "Packs and wraps", color: "#b3541e" },
  { name: "Jun", does: "New this month", color: "#1f7a6d" },
];

export const TRUCKS: Truck[] = [
  { id: 1, route: "North", driver: "Lou", leaves: "11:00 AM", minutes: 660, holds: 120, sent: false },
  { id: 2, route: "City", driver: "Bea", leaves: "12:30 PM", minutes: 750, holds: 90, sent: false },
  { id: 3, route: "Valley", driver: "Sam", leaves: "2:00 PM", minutes: 840, holds: 150, sent: false },
  { id: 4, route: "South", driver: "Ines", leaves: "3:30 PM", minutes: 930, holds: 100, sent: false },
];

export const STOCK: Stock[] = [
  { id: "pots", name: "Terracotta pots, 12 inch", aisle: "Aisle B2", on: 18, perDay: 14, coming: 0 },
  { id: "mulch", name: "Cedar mulch", aisle: "Yard", on: 96, perDay: 40, coming: 0 },
  { id: "seed", name: "Wildflower seed", aisle: "Aisle C1", on: 52, perDay: 18, coming: 0 },
  { id: "planters", name: "Cedar planters", aisle: "Aisle B4", on: 33, perDay: 8, coming: 0 },
  { id: "soil", name: "Potting soil", aisle: "Yard", on: 310, perDay: 62, coming: 0 },
  { id: "feed", name: "Tomato feed", aisle: "Aisle A3", on: 120, perDay: 16, coming: 0 },
  { id: "hose", name: "Garden hose, 50 foot", aisle: "Aisle D1", on: 74, perDay: 9, coming: 0 },
  { id: "lights", name: "Path lights", aisle: "Aisle D3", on: 60, perDay: 6, coming: 0 },
  { id: "gloves", name: "Work gloves", aisle: "Aisle A1", on: 140, perDay: 11, coming: 0 },
];

const line = (item: ItemId, qty: number): Line => ({ item, qty });

export const ORDERS: Order[] = [
  { id: 4101, customer: "Maple Row Nursery", day: 0, truck: 1, status: 3, who: "Omar", lines: [line("soil", 30), line("feed", 12)] },
  { id: 4102, customer: "Hilltop Garden Center", day: 0, truck: 1, status: 3, who: "Ruth", lines: [line("mulch", 24), line("gloves", 12)] },
  { id: 4103, customer: "Birdsong Flowers", day: 0, truck: 1, status: 2, who: "Nia", lines: [line("soil", 16), line("seed", 12)], note: "Back door, please. The front is being painted." },
  { id: 4104, customer: "Corner Hardware", day: 0, truck: 2, status: 2, who: "Theo", lines: [line("hose", 14), line("lights", 8)] },
  { id: 4105, customer: "Greenway Schools", day: 0, truck: 2, status: 1, who: "Omar", lines: [line("planters", 10), line("soil", 24)], note: "For the third grade garden. Ask for Mr. Bell." },
  { id: 4106, customer: "The Potting Bench", day: 0, truck: 2, status: 0, who: "Nia", lines: [line("pots", 24)], note: "They said they're happy to take some today and the rest tomorrow." },
  { id: 4107, customer: "Valley Farm and Feed", day: 0, truck: 3, status: 0, who: "Omar", lines: [line("soil", 40), line("mulch", 16)] },
  { id: 4108, customer: "Sunny Acre", day: 0, truck: 3, status: 1, who: "Ruth", lines: [line("feed", 18), line("seed", 20)] },
  { id: 4109, customer: "Three Pines Nursery", day: 0, truck: 3, status: 0, who: "Omar", lines: [line("mulch", 30)] },
  { id: 4110, customer: "Lakeside Lawn and Patio", day: 0, truck: 4, status: 0, who: "Jun", lines: [line("planters", 12), line("lights", 16), line("soil", 20)] },
  { id: 4111, customer: "Second Street Market", day: 0, truck: 4, status: 0, who: "Ruth", lines: [line("gloves", 8), line("seed", 12)], note: "Truck 3 drives past them too." },
  { id: 4112, customer: "Old Mill Gardens", day: 0, truck: 4, status: 0, who: "Nia", lines: [line("soil", 44)] },
  { id: 4113, customer: "Maple Row Nursery", day: 1, truck: 1, status: 0, who: "Omar", lines: [line("soil", 26)] },
  { id: 4114, customer: "Rosewood Inn", day: 1, truck: 2, status: 0, who: "Jun", lines: [line("lights", 18)] },
  { id: 4115, customer: "Hilltop Garden Center", day: 1, truck: 1, status: 0, who: "Ruth", lines: [line("mulch", 36)] },
  { id: 4116, customer: "Corner Hardware", day: 1, truck: 2, status: 0, who: "Theo", lines: [line("gloves", 15)] },
];

// Cases sent on the last nine working days. Today's bar comes from the trucks that have left.
export const PAST = [
  { day: "Wed, Feb 24", cases: 388 }, { day: "Thu, Feb 25", cases: 412 }, { day: "Fri, Feb 26", cases: 365 },
  { day: "Mon, Mar 1", cases: 430 }, { day: "Tue, Mar 2", cases: 405 }, { day: "Wed, Mar 3", cases: 398 },
  { day: "Thu, Mar 4", cases: 441 }, { day: "Fri, Mar 5", cases: 420 }, { day: "Mon, Mar 8", cases: 417 },
];

/* The game. It belongs to the whole team: nobody is ranked against anybody. */
export const POINTS = { loaded: 10, sent: 50, reordered: 15, fixed: 20 };
export const START_POINTS = 1310;
export const STREAK = 12;
export const LEVELS = [
  { level: 7, from: 1000, to: 1500, prize: "Friday lunch for everyone" },
  { level: 8, from: 1500, to: 2000, prize: "an early Friday" },
];

export type State = {
  orders: Order[];
  stock: Stock[];
  trucks: Truck[];
  points: number;
  thanks: Record<string, number>;
  log: { text: string; points: number }[];
};

export const START: State = {
  orders: ORDERS,
  stock: STOCK,
  trucks: TRUCKS,
  points: START_POINTS,
  thanks: {},
  log: [{ text: "Ruth loaded Hilltop Garden Center", points: 10 }, { text: "Omar loaded Maple Row Nursery", points: 10 }],
};

/* Worked out from the lists */
export const cases = (o: Order) => o.lines.reduce((n, l) => n + l.qty, 0);
export const item = (s: State, id: ItemId) => s.stock.find((i) => i.id === id)!;
export const short = (s: State, o: Order) => (o.status > 0 ? [] : o.lines.filter((l) => l.qty > item(s, l.item).on));
export const onTruck = (s: State, id: number) => s.orders.filter((o) => o.day === 0 && o.truck === id);
export const load = (s: State, id: number) => onTruck(s, id).reduce((n, o) => n + cases(o), 0);
export const days = (i: Stock) => i.on / i.perDay;
export const isLow = (i: Stock) => days(i) < LOW_DAYS;
export const open = (s: State, who: string) => s.orders.filter((o) => o.day === 0 && o.who === who && o.status < 3);
export const level = (points: number) => LEVELS.find((l) => points < l.to) ?? LEVELS[LEVELS.length - 1];
export const canSend = (s: State, t: Truck) => !t.sent && load(s, t.id) <= t.holds && onTruck(s, t.id).every((o) => o.status === 3);

// What has to happen before a truck can go, in words.
export function waiting(s: State, t: Truck) {
  const left = onTruck(s, t.id).filter((o) => o.status < 3).length;
  const over = load(s, t.id) - t.holds;
  if (over > 0) return `${over} cases too many`;
  if (left) return `${left} ${left === 1 ? "order" : "orders"} still to load`;
  return "";
}

export type Goal = { name: string; now: number; of: number };
export function goals(s: State): Goal[] {
  const today = s.orders.filter((o) => o.day === 0);
  const low = s.stock.filter((i) => isLow(i) || i.coming > 0);
  return [
    { name: "Load every order", now: today.filter((o) => o.status >= 3).length, of: today.length },
    { name: "Send every truck on time", now: s.trucks.filter((t) => t.sent).length, of: s.trucks.length },
    { name: "Reorder what's running low", now: low.filter((i) => i.coming > 0).length, of: low.length },
  ];
}

export type Need = { key: string; title: string; why: string; go: { view: "orders" | "trucks" | "stock"; order?: number }; button: string };
export function needs(s: State): Need[] {
  const list: Need[] = [];
  for (const t of s.trucks.filter((t) => !t.sent && t.minutes - NOW.minutes <= 60)) {
    const left = onTruck(s, t.id).filter((o) => o.status < 3);
    if (left.length)
      list.push({
        key: `t${t.id}`, title: `Truck ${t.id} leaves in ${t.minutes - NOW.minutes} minutes`,
        why: left.length === 1 ? `${left[0].customer} is ${STEPS[left[0].status].toLowerCase()} and still has to be loaded.` : `${left.length} orders still have to be loaded.`,
        go: left.length === 1 ? { view: "orders", order: left[0].id } : { view: "trucks" }, button: left.length === 1 ? "Open the order" : "See the truck",
      });
    else if (canSend(s, t)) list.push({ key: `s${t.id}`, title: `Truck ${t.id} is ready to go`, why: `Everything is on. ${t.driver} can leave now.`, go: { view: "trucks" }, button: "See the truck" });
  }
  for (const o of s.orders.filter((o) => o.day === 0))
    for (const l of short(s, o))
      list.push({
        key: `o${o.id}`, title: `${o.customer} is ${l.qty - item(s, l.item).on} cases short`,
        why: `They ordered ${l.qty} of ${item(s, l.item).name.toLowerCase()}. There are ${item(s, l.item).on} on the shelf.`,
        go: { view: "orders", order: o.id }, button: "Fix the order",
      });
  for (const t of s.trucks.filter((t) => !t.sent && load(s, t.id) > t.holds))
    list.push({ key: `f${t.id}`, title: `Truck ${t.id} is ${load(s, t.id) - t.holds} cases over`, why: `It holds ${t.holds}. One order has to ride with someone else.`, go: { view: "trucks" }, button: "Move an order" });
  const low = s.stock.filter((i) => isLow(i) && !i.coming);
  if (low.length)
    list.push({ key: "low", title: `${low.length} ${low.length === 1 ? "item runs" : "items run"} out this week`, why: low.map((i) => i.name.split(",")[0]).join(", ") + ".", go: { view: "stock" }, button: "Reorder" });
  return list;
}

/* What people can do */
export type Act =
  | { do: "step"; order: number }
  | { do: "split"; order: number }
  | { do: "truck"; order: number; truck: number }
  | { do: "who"; order: number; who: string }
  | { do: "send"; truck: number }
  | { do: "reorder"; item: ItemId }
  | { do: "thank"; who: string };

const set = (s: State, id: number, change: Partial<Order>) => s.orders.map((o) => (o.id === id ? { ...o, ...change } : o));
const add = (s: State, text: string, points: number): Pick<State, "log" | "points"> => ({ log: [{ text, points }, ...s.log], points: s.points + points });

export function act(s: State, a: Act): State {
  if ("order" in a) {
    const o = s.orders.find((x) => x.id === a.order)!;
    if (o.status === 4) return s;
    if (a.do === "step") {
      if (o.status > 2 || short(s, o).length) return s;
      const status = (o.status + 1) as Status;
      const stock = o.status === 0 ? s.stock.map((i) => ({ ...i, on: i.on - (o.lines.find((l) => l.item === i.id)?.qty ?? 0) })) : s.stock;
      const words = { 1: "started on", 2: "packed", 3: "loaded", 4: "sent" }[status as 1 | 2 | 3 | 4];
      return { ...s, stock, orders: set(s, o.id, { status }), ...add(s, `${o.who} ${words} ${o.customer}`, status === 3 ? POINTS.loaded : 0) };
    }
    if (a.do === "split") {
      const now = o.lines.map((l) => ({ ...l, qty: Math.min(l.qty, item(s, l.item).on) })).filter((l) => l.qty > 0);
      const later = o.lines.map((l) => ({ ...l, qty: l.qty - Math.min(l.qty, item(s, l.item).on) })).filter((l) => l.qty > 0);
      const id = Math.max(...s.orders.map((x) => x.id)) + 1;
      const rest: Order = { id, customer: o.customer, day: 1, truck: o.truck, status: 0, who: o.who, lines: later, note: `The rest of order ${o.id}.` };
      const sum = later.reduce((n, l) => n + l.qty, 0);
      return { ...s, orders: [...set(s, o.id, { lines: now }), rest], ...add(s, `${o.customer} gets ${cases({ ...o, lines: now })} today and ${sum} tomorrow`, POINTS.fixed) };
    }
    if (a.do === "truck") {
      const was = load(s, o.truck) > s.trucks[o.truck - 1].holds;
      const next = { ...s, orders: set(s, o.id, { truck: a.truck }) };
      const fixed = o.day === 0 && was && load(next, o.truck) <= s.trucks[o.truck - 1].holds && load(next, a.truck) <= s.trucks[a.truck - 1].holds;
      return { ...next, ...add(s, `${o.customer} moved to truck ${a.truck}`, fixed ? POINTS.fixed : 0) };
    }
    return { ...s, orders: set(s, o.id, { who: a.who }), ...add(s, `${a.who} took over ${o.customer}`, 0) };
  }
  if (a.do === "send") {
    const t = s.trucks.find((x) => x.id === a.truck)!;
    if (!canSend(s, t)) return s;
    return {
      ...s,
      trucks: s.trucks.map((x) => (x.id === t.id ? { ...x, sent: true } : x)),
      orders: s.orders.map((o) => (o.day === 0 && o.truck === t.id ? { ...o, status: 4 } : o)),
      ...add(s, `${t.driver} left on time with truck ${t.id}`, POINTS.sent),
    };
  }
  if (a.do === "reorder") {
    const i = item(s, a.item);
    if (i.coming) return s;
    return { ...s, stock: s.stock.map((x) => (x.id === i.id ? { ...x, coming: x.perDay * 10 } : x)), ...add(s, `You reordered ${i.name.toLowerCase()}`, isLow(i) ? POINTS.reordered : 0) };
  }
  return { ...s, thanks: { ...s.thanks, [a.who]: (s.thanks[a.who] ?? 0) + 1 }, ...add(s, `You thanked ${a.who}`, 0) };
}
