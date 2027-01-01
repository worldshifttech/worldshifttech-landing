"use client";

import { useEffect, useRef, useState } from "react";
import { FEEL, PAIN, PEOPLE, SKETCHES, TOOK, WATCH } from "./people";
import type { FeelId, PainId, Person, PersonId, WatchId } from "./people";
import Scene from "./Scenes";
import s from "./play.module.css";

// How it plays (World Shift Tech team, Dec 31, 2026): pick a person, make three short decisions, spend the time you got back.
// No points, no ranks, no wrong answers, because this is somebody's work. Progress is shown in that person's own terms,
// every result says who it helped, and one decision in each story is one the assistant isn't sure about.

type Phase = "said" | "ask" | "after" | "spend" | "end";

const back = (person: Person, count: number) =>
  person.decisions.slice(0, count).reduce((sum, d) => sum + d.usual - TOOK, 0);

export function timeWords(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${rest} min`;
  return rest ? `${hours} h ${rest} min` : `${hours} h`;
}

function Tool({ person, onLeave, onMake }: { person: Person; onLeave: () => void; onMake: () => void }) {
  const [phase, setPhase] = useState<Phase>("said");
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const done = phase === "said" || phase === "ask" ? step : Math.min(step + 1, 3);
  const decision = person.decisions[step];
  const total = back(person, 3);

  // Read each new card out for people using a screen reader, and keep the keyboard on it.
  useEffect(() => {
    if (started.current) panel.current?.focus({ preventScroll: true });
    started.current = true;
  }, [phase, step]);

  const choose = (index: number) => {
    setPick(index);
    setPhase("after");
  };
  const next = () => {
    if (step === 2) setPhase("spend");
    else {
      setStep(step + 1);
      setPhase("ask");
    }
  };

  return (
    <div className={`${s.tool} ${s[person.id]}`}>
      <div className={s.bar}>
        <h2>{person.tool}</h2>
        <button type="button" className={s.leave} onClick={onLeave}>
          Pick someone else
        </button>
      </div>
      <div className={s.stage}>
        <div className={s.view}>
          <Scene who={person.id} done={done} label={`${person.sceneLabel}. ${done} of 3 done.`} tag="play" />
          <dl className={s.counts}>
            <div>
              <dt>{person.counter}</dt>
              <dd>{done} of 3</dd>
            </div>
            <div>
              <dt>Time back</dt>
              <dd key={done} className={done ? s.pop : ""}>{timeWords(back(person, done))}</dd>
            </div>
          </dl>
        </div>

        <div className={s.panel} ref={panel} tabIndex={-1} key={`${phase}${step}`} aria-live="polite">
          {phase === "said" && (
            <>
              <p className={s.small}>{person.name} said</p>
              <p className={s.quote}>{person.said}</p>
              <p>{person.fit}</p>
              <div className={s.buttons}>
                <button type="button" onClick={() => setPhase("ask")}>{person.start}</button>
              </div>
            </>
          )}

          {phase === "ask" && (
            <>
              <p className={s.small}>{person.clock[step]}</p>
              <h3>{decision.title}</h3>
              <p>{decision.found}</p>
              {decision.unsure && <p className={s.unsure}>{decision.unsure}</p>}
              <div className={s.buttons}>
                {decision.choices.map((choice, i) => (
                  <button type="button" key={choice.label} onClick={() => choose(i)}>{choice.label}</button>
                ))}
              </div>
            </>
          )}

          {phase === "after" && (
            <>
              <p className={s.small}>{person.clock[step + 1]}</p>
              <p className={s.mine}>{decision.choices[pick].label}</p>
              <p className={s.after}>{decision.choices[pick].after}</p>
              <p className={s.small}>
                Usually {decision.usual} minutes. This took {TOOK}.
              </p>
              <div className={s.buttons}>
                <button type="button" onClick={next}>{step === 2 ? "See what you got back" : "Next one"}</button>
              </div>
            </>
          )}

          {phase === "spend" && (
            <>
              <p className={s.small}>{person.finish} You got back</p>
              <p className={s.big}>{timeWords(total)}</p>
              <h3>What would you do with it?</h3>
              <div className={s.buttons}>
                {person.spend.map((choice, i) => (
                  <button
                    type="button"
                    key={choice.label}
                    onClick={() => {
                      setPick(i);
                      setPhase("end");
                    }}
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {phase === "end" && (
            <>
              <p className={s.mine}>{person.spend[pick].label}</p>
              <p className={s.after}>{person.spend[pick].after}</p>
              <p>You made all three decisions. The assistant did the looking up.</p>
              <div className={s.buttons}>
                <button type="button" onClick={onMake}>Make one for you</button>
                <button type="button" className={s.quiet} onClick={onLeave}>Play as someone else</button>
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
      ? `Hi Drew, I made a sketch on your example page. ${WATCH.find((w) => w.id === watch)?.said}, and ${PAIN.find((p) => p.id === pain)?.said}. I'd want my tool to feel ${feel}. This is `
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
  const [who, setWho] = useState<PersonId | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const maker = useRef<HTMLElement>(null);
  const person = PEOPLE.find((p) => p.id === who);

  const go = (id: PersonId | null) => {
    setWho(id);
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" }));
  };

  return (
    <div className={s.play}>
      <section ref={top} className={`${s.band} ${person ? s[`${person.id}Band`] : ""}`}>
        <div className="ws-wrap">
          {person ? (
            <Tool
              key={person.id}
              person={person}
              onLeave={() => go(null)}
              onMake={() => {
                maker.current?.scrollIntoView({ block: "start" });
                maker.current?.focus({ preventScroll: true });
              }}
            />
          ) : (
            <>
              {lead}
              <ul className={s.people}>
                {PEOPLE.map((p) => (
                  <li key={p.id}>
                    <button type="button" className={`${s.pick} ${s[p.id]}`} onClick={() => go(p.id)}>
                      <Scene who={p.id} done={p.id === "bakery" ? 1 : 2} label="" tag="pick" />
                      <span className={s.pickwords}>
                        <strong>{p.name}</strong> {p.job}
                        <q>{p.said}</q>
                        <span className={s.go}>Play as {p.name}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <section ref={maker} tabIndex={-1} className={s.makerband} aria-labelledby="make-title">
        <div className="ws-wrap">
          <h2 id="make-title">Now make one for you</h2>
          <Maker talk={talk} />
        </div>
      </section>
    </div>
  );
}
