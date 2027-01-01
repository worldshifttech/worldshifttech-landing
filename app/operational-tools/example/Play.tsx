"use client";

import { useEffect, useRef, useState } from "react";
import { BOARDS, FEEL, PAIN, SKETCHES, TOOK, WATCH } from "./boards";
import type { Board, BoardId, Done, FeelId, PainId, WatchId } from "./boards";
import Art, { Mark } from "./Art";
import s from "./play.module.css";

// How it plays (World Shift Tech team, Jan 1, 2027): a game menu of dashboards, each a different kind for a different kind of work.
// Pick one, settle the three marked things in any order, and watch the board change. Cleared boards stay cleared on the menu.
// No points, no ranks, no wrong answers. Nothing is saved or sent: a reload starts over.

type Pick = BoardId | "yours";
const NONE: Done = [false, false, false];
const ALL: Done = [true, true, true];
const START: Record<BoardId, Done> = { dock: NONE, week: NONE, drawing: NONE, site: NONE, offices: NONE };

const timeBack = (board: Board, done: Done) => board.items.reduce((sum, item, i) => sum + (done[i] ? item.usual - TOOK : 0), 0);

function timeWords(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${rest} min`;
  return rest ? `${hours} h ${rest} min` : `${hours} h`;
}

// A board nobody has played yet plays itself on the menu, like a game waiting for someone to sit down.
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

function Menu({ pick, done, lead, onPick, onOpen }: {
  pick: Pick;
  done: Record<BoardId, Done>;
  lead: React.ReactNode;
  onPick: (pick: Pick) => void;
  onOpen: (pick: Pick) => void;
}) {
  const demo = useDemo(pick);
  const list = useRef<HTMLUListElement>(null);
  const board = BOARDS.find((b) => b.id === pick);
  const cleared = BOARDS.filter((b) => done[b.id].every(Boolean)).length;
  const total = BOARDS.reduce((sum, b) => sum + timeBack(b, done[b.id]), 0);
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
            const won = b && done[b.id].every(Boolean);
            return (
              <li key={id}>
                <button
                  type="button"
                  className={`${s.entry} ${id === pick ? s.picked : ""}`}
                  aria-pressed={id === pick}
                  onPointerEnter={(e) => e.pointerType === "mouse" && onPick(id)}
                  onClick={() => (id === pick ? onOpen(id) : onPick(id))}
                >
                  <Mark name={id} />
                  <span>{b ? b.work : "Make your own"}</span>
                  {won && <b className={s.won}>Cleared</b>}
                </button>
              </li>
            );
          })}
        </ul>
        {cleared > 0 && (
          <p className={s.score}>
            {cleared} of 5 cleared, {timeWords(total)} back
          </p>
        )}
      </div>

      <div className={s.preview} key={pick}>
        {board ? (
          <Art board={board.id} done={done[board.id].some(Boolean) ? done[board.id] : demo} label={board.picture} tag="menu" />
        ) : (
          <div className={s.blank}><Mark name="yours" /></div>
        )}
        <div className={s.about}>
          <div>
            <h2>{board ? board.name : "Yours"}</h2>
            <p>{board ? board.forWhom : "Three taps, and a sketch of a dashboard for your work."}</p>
          </div>
          <button type="button" className={s.start} onClick={() => onOpen(pick)}>
            {board ? "Play" : "Start"}
          </button>
        </div>
      </div>
    </div>
  );
}

type View = { at: "list" } | { at: "item"; item: number } | { at: "after"; item: number; choice: number };

function Game({ board, done, onDone, onMenu, onMake, onAgain }: {
  board: Board;
  done: Done;
  onDone: (done: Done) => void;
  onMenu: () => void;
  onMake: () => void;
  onAgain: () => void;
}) {
  const [view, setView] = useState<View>({ at: "list" });
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const left = done.filter((d) => !d).length;
  const item = view.at === "list" ? null : board.items[view.item];

  // Read each new card out for people using a screen reader, and keep the keyboard on it.
  useEffect(() => {
    if (!first.current) panel.current?.focus({ preventScroll: true });
    first.current = false;
  }, [view]);

  const choose = (index: number, choice: number) => {
    onDone(done.map((d, i) => d || i === index) as Done);
    setView({ at: "after", item: index, choice });
  };

  return (
    <div className={s.tool}>
      <div className={s.bar}>
        <button type="button" className={s.leave} onClick={onMenu}>Menu</button>
        <h2>{board.name}</h2>
        <dl className={s.stats}>
          {board.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd key={stat.value(done)} className={s.pop}>{stat.value(done)}</dd>
            </div>
          ))}
          <div>
            <dt>Time back</dt>
            <dd key={left} className={s.pop}>{timeWords(timeBack(board, done))}</dd>
          </div>
        </dl>
      </div>

      <div className={s.stage}>
        <div className={s.view}>
          <Art board={board.id} done={done} label={`${board.picture}. ${3 - left} of 3 settled.`} tag="play" />
          {board.items.map((it, i) =>
            done[i] ? left > 0 && (
              <span key={it.title} className={`${s.spot} ${s.settled}`} style={{ left: `${it.spot[0]}%`, top: `${it.spot[1]}%` }} aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="m5 13 5 5 9-11" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            ) : (
              <button
                key={it.title}
                type="button"
                className={`${s.spot} ${view.at === "item" && view.item === i ? s.open : ""}`}
                style={{ left: `${it.spot[0]}%`, top: `${it.spot[1]}%` }}
                aria-label={it.title}
                onClick={() => setView({ at: "item", item: i })}
              >
                {i + 1}
              </button>
            ),
          )}
        </div>

        <div className={s.panel} ref={panel} tabIndex={-1} key={JSON.stringify(view)} aria-live="polite">
          {view.at === "list" && left > 0 && (
            <>
              <div>
                <p className={s.small}>They asked for this</p>
                <p className={s.quote}>{board.asked}</p>
              </div>
              <h3>{left === 1 ? "1 thing needs you" : `${left} things need you`}</h3>
              <ul className={s.todo}>
                {board.items.map((it, i) => (
                  <li key={it.title}>
                    <button type="button" disabled={done[i]} onClick={() => setView({ at: "item", item: i })}>
                      <b>{done[i] ? "\u2713" : i + 1}</b>
                      <span>{it.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {view.at === "list" && left === 0 && (
            <>
              <h3>{board.clear}</h3>
              <div>
                <p className={s.small}>You got back</p>
                <p className={s.big}>{timeWords(timeBack(board, done))}</p>
              </div>
              <p>You made every decision. The assistant did the looking up.</p>
              <div className={s.buttons}>
                <button type="button" onClick={onMenu}>Pick another dashboard</button>
                <button type="button" className={s.quiet} onClick={onMake}>Make your own</button>
                <button type="button" className={s.again} onClick={onAgain}>Play this one again</button>
              </div>
            </>
          )}

          {view.at === "item" && item && (
            <>
              <h3>{item.title}</h3>
              <p>{item.found}</p>
              {item.unsure && <p className={s.unsure}>{item.unsure}</p>}
              <div className={s.buttons}>
                {item.choices.map((choice, i) => (
                  <button type="button" key={choice.label} onClick={() => choose(view.item, i)}>{choice.label}</button>
                ))}
              </div>
            </>
          )}

          {view.at === "after" && item && (
            <>
              <p className={s.mine}>{item.choices[view.choice].label}</p>
              <p className={s.after}>{item.choices[view.choice].after}</p>
              <p className={s.small}>Usually {item.usual} minutes. This took {TOOK}.</p>
              <div className={s.buttons}>
                <button type="button" onClick={() => setView({ at: "list" })}>{left ? "Back to the board" : "See what you got back"}</button>
              </div>
            </>
          )}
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
  const [playing, setPlaying] = useState(false);
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(START);
  const top = useRef<HTMLDivElement>(null);
  const board = BOARDS.find((b) => b.id === pick);

  const go = (to: Pick, play: boolean) => {
    setPick(to);
    setPlaying(play);
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" }));
  };

  return (
    <div className={`${s.play} ${s[pick]}`} ref={top}>
      <div className={`ws-wrap ${playing ? s.inplay : ""}`}>
        {!playing && <Menu pick={pick} done={done} lead={lead} onPick={setPick} onOpen={(to) => go(to, true)} />}
        {playing && board && (
          <Game
            key={`${board.id}${round}`}
            board={board}
            done={done[board.id]}
            onDone={(d) => setDone((all) => ({ ...all, [board.id]: d }))}
            onMenu={() => go(pick, false)}
            onMake={() => go("yours", true)}
            onAgain={() => {
              setDone((all) => ({ ...all, [board.id]: NONE }));
              setRound(round + 1);
            }}
          />
        )}
        {playing && !board && (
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
