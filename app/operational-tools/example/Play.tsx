"use client";

import { useEffect, useRef, useState } from "react";
import { BOARDS, FEEL, PAIN, SKETCHES, WATCH } from "./boards";
import type { BoardId, Done, FeelId, PainId, WatchId } from "./boards";
import Art, { Mark } from "./Art";
import Distribution from "./distribution/Distribution";
import s from "./play.module.css";

// A game menu of working dashboards, one for each kind of business (Drew, Jan 1, 2027: "gamify dashboards for those industries").
// Distribution is built. The others join READY as they're finished.

type Pick = BoardId | "yours";
const READY: Pick[] = ["dock", "yours"];
const ALL: Done = [true, true, true];

// The picture on the menu fills itself in, like a game waiting for someone to sit down.
function useDemo(pick: Pick) {
  const [beat, setBeat] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      setStill(quiet.matches);
      setBeat((b) => (b + 1) % 6);
    }, 1500);
    return () => clearInterval(timer);
  }, [pick]);
  return still ? ALL : ([beat > 0, beat > 1, beat > 2] as Done);
}

function Menu({ pick, lead, onPick, onOpen }: {
  pick: Pick;
  lead: React.ReactNode;
  onPick: (pick: Pick) => void;
  onOpen: (pick: Pick) => void;
}) {
  const demo = useDemo(pick);
  const list = useRef<HTMLUListElement>(null);
  const board = BOARDS.find((b) => b.id === pick);
  const order: Pick[] = [...BOARDS.map((b) => b.id), "yours"];

  const arrows = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const at = (order.indexOf(pick) + step + order.length) % order.length;
    onPick(order[at]);
    list.current?.querySelectorAll("button")[at]?.focus();
  };

  return (
    <div className={s.menu}>
      <div className={s.choose}>
        {lead}
        <ul ref={list} onKeyDown={arrows}>
          {order.map((id) => {
            const b = BOARDS.find((x) => x.id === id);
            return (
              <li key={id}>
                <button
                  type="button"
                  className={`${s.entry} ${id === pick ? s.picked : ""}`}
                  aria-pressed={id === pick}
                  onPointerEnter={(e) => e.pointerType === "mouse" && onPick(id)}
                  onClick={() => (id === pick && READY.includes(id) ? onOpen(id) : onPick(id))}
                >
                  <Mark name={id} />
                  <span>{b ? b.work : "Make your own"}</span>
                  {!READY.includes(id) && <b className={s.won}>Next</b>}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={s.preview} key={pick}>
        {board ? (
          <Art board={board.id} done={demo} label={board.picture} tag="menu" />
        ) : (
          <div className={s.blank}><Mark name="yours" /></div>
        )}
        <div className={s.about}>
          <div>
            <h2>{board ? board.work : "Yours"}</h2>
            <p>{board ? board.forWhom : "Three taps, and a sketch of a dashboard for your work."}</p>
          </div>
          <button type="button" className={s.start} disabled={!READY.includes(pick)} onClick={() => onOpen(pick)}>
            {READY.includes(pick) ? "Open" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Chips<T extends string>({ name, options, value, onPick }: {
  name: string;
  options: readonly { id: T; label: string }[];
  value: T | null;
  onPick: (id: T) => void;
}) {
  return (
    <fieldset className={s.ask}>
      <legend>{name}</legend>
      <div>
        {options.map((option) => (
          <label key={option.id} className={s.chip}>
            <input type="radio" name={name} checked={value === option.id} onChange={() => onPick(option.id)} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// `talk` draws the way to reach Drew, with a message that already says what the visitor picked.
function Maker({ talk }: { talk: (message: string) => React.ReactNode }) {
  const [watch, setWatch] = useState<WatchId | null>(null);
  const [pain, setPain] = useState<PainId | null>(null);
  const [feel, setFeel] = useState<FeelId | null>(null);
  const [open, setOpen] = useState(false);

  const sketch = watch && pain ? SKETCHES[watch][pain] : null;
  const message =
    watch && pain && feel
      ? `Hi Drew, I made a sketch on your dashboards page. ${WATCH.find((w) => w.id === watch)?.said}, and ${PAIN.find((p) => p.id === pain)?.said}. I'd want my tool to feel ${feel}. This is `
      : "";

  return (
    <div className={s.maker}>
      <div className={s.asks}>
        <Chips name="What do you look after?" options={WATCH} value={watch} onPick={(id) => { setWatch(id); setOpen(false); }} />
        {watch && <Chips name="What gets in your way?" options={PAIN} value={pain} onPick={(id) => { setPain(id); setOpen(false); }} />}
        {sketch && <Chips name="How should it feel?" options={FEEL} value={feel} onPick={setFeel} />}
      </div>
      <div className={`${s.sketch} ${sketch ? s[feel ?? "plain"] : s.empty}`} aria-live="polite">
        {sketch ? (
          <div key={sketch.title} className={s.sketchin}>
            <h3>{sketch.title}</h3>
            <p>{sketch.line}</p>
            {open ? <p className={s.opened}>{sketch.after}</p> : <button type="button" onClick={() => setOpen(true)}>{sketch.button}</button>}
          </div>
        ) : (
          <p>{watch ? "One more answer and it's here." : "Yours shows up here."}</p>
        )}
      </div>
      {message && (
        <div className={s.talk}>
          <p>This is a sketch from three taps. A real one starts with a conversation about your week.</p>
          {talk(message)}
        </div>
      )}
    </div>
  );
}

export default function Play({ lead, talk }: { lead: React.ReactNode; talk: (message: string) => React.ReactNode }) {
  const [pick, setPick] = useState<Pick>("dock");
  const [playing, setPlaying] = useState(true); // The draft opens on the dashboard itself. The menu comes first once all five are built.
  const top = useRef<HTMLDivElement>(null);

  const go = (to: Pick, play: boolean) => {
    setPick(to);
    setPlaying(play);
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" }));
  };

  return (
    <div className={`${s.play} ${s[pick]}`} ref={top}>
      <div className={playing ? s.inplay : "ws-wrap"}>
        {!playing && <Menu pick={pick} lead={lead} onPick={setPick} onOpen={(to) => go(to, true)} />}
        {playing && pick === "dock" && <Distribution onMenu={() => go(pick, false)} />}
        {playing && pick === "yours" && (
          <div className={s.tool}>
            <div className={s.bar}>
              <button type="button" className={s.leave} onClick={() => go("yours", false)}>Menu</button>
              <h2>Make your own</h2>
            </div>
            <Maker talk={talk} />
          </div>
        )}
      </div>
    </div>
  );
}
