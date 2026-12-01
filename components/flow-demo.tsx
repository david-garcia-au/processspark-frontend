"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  BellRing,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  ListChecks,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { prefersReducedMotion, reducedOnServer, subscribeMotion } from "@/components/team-explorer";
import { revealForCursor, useBeatClock } from "@/components/demo-clock";
import type { CrmDemoUi } from "@/lib/crm-demo";
import type { FlowBeat, FlowBrief, FlowDemo, FlowPerson, FlowScreen } from "@/lib/flow-demo";

/**
 * A scripted CRM demo driven entirely by data (lib/flow-demo.ts): person
 * intros on photos, then app screens where the cursor clicks real elements
 * and the screen changes. Same stage, cards, cursor and controls as the other
 * demos (see the solution-demo-video skill). Narration is the square cards.
 */
const INTRO_MS = 10000;
const TASK_MS = 6000;
const HOLD_MS = 2300;
const CHAR_MS = 55;
const RESULT_MS = 7000;

type Plan = { total: number; lastApply: number };
function planOf(beat: FlowBeat): Plan {
  if (beat.t === "intro") return { total: INTRO_MS, lastApply: 0 };
  let t = (beat.task ? TASK_MS : 0) + 900;
  let last = t;
  for (const s of beat.steps) {
    const apply = s.type ? t + 2000 + s.type.length * CHAR_MS + 700 : t + 1900;
    last = apply;
    t = apply + HOLD_MS;
  }
  return { lastApply: last, total: last + (beat.result ? 800 + RESULT_MS : 2800) };
}

function Brief({ icon, c, at }: { icon: React.ReactNode; c: FlowBrief; at: string }) {
  return (
    <div className="crm-brief" data-at={at}>
      <p className="crm-brief-label">
        {icon}
        {c.label}
      </p>
      <p className="crm-brief-text">{c.text}</p>
    </div>
  );
}

function Avatar({ p }: { p: FlowPerson }) {
  const tint: Record<string, string> = { blue: "bg-blue-500", amber: "bg-amber-500", emerald: "bg-emerald-500" };
  return (
    <span className={`crm-avatar ${tint[p.tint] ?? "bg-gray-500"}`} aria-hidden="true">
      {p.initials}
    </span>
  );
}

function ScreenView({ s, typed, typing }: { s: FlowScreen; typed: Record<string, string>; typing: string | null }) {
  const n = s.cols?.length ?? 0;
  const tpl = n ? `minmax(0,1.9fr) ${"minmax(0,1fr) ".repeat(Math.max(0, n - 2))}190px` : undefined;
  return (
    <div className="fd-screen">
      <div className="fd-head">
        <div>
          <h3>{s.title}</h3>
          {s.sub ? <p>{s.sub}</p> : null}
        </div>
        {s.buttons?.length ? (
          <div className="fd-btns">
            {s.buttons.map((b) => (
              <span key={b.id} className="fd-btn" data-fid={b.id} data-kind={b.kind ?? "primary"}>
                {b.label}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      {s.banner ? (
        <p className="fd-banner" data-tone={s.banner.tone}>
          {s.banner.text}
        </p>
      ) : null}
      {s.fields?.length ? (
        <div className="fd-fields">
          {s.fields.map((f, i) =>
            f.opt ? (
              <span key={i} className="fd-opt" data-fid={f.id} data-on={f.on ? "true" : undefined}>
                <b>{f.label}</b>
                {f.value}
              </span>
            ) : (
              <label key={i} className="fd-field" data-wide={!f.value && !f.id ? "true" : undefined}>
                <small>{f.label}</small>
                {f.id ? (
                  <span className="fd-input" data-fid={f.id} data-active={typed[f.id] !== undefined ? "true" : undefined}>
                    {typed[f.id] ?? f.value}
                    {typing === f.id ? <i className="crm-caret" aria-hidden="true" /> : null}
                  </span>
                ) : f.value ? (
                  <span className="fd-val">{f.value}</span>
                ) : null}
              </label>
            ),
          )}
        </div>
      ) : null}
      {s.rows?.length ? (
        <div className="crm-table fd-table">
          <div className="crm-tr crm-th" style={{ gridTemplateColumns: tpl }}>
            {s.cols?.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          {s.rows.map((r, i) => (
            <div key={i} className="crm-tr fd-tr" style={{ gridTemplateColumns: tpl }} data-fid={r.id} data-flash={r.flash ? "true" : undefined}>
              {r.cells.map((c, j) => (
                <span key={j} className={j === 0 ? "fd-c0" : "fd-cx"}>
                  {c}
                </span>
              ))}
              {r.pill ? (
                <span className="fd-pill" data-tone={r.pill.tone}>
                  {r.pill.text}
                </span>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
      {s.toast ? (
        <p className="qd-toast" key={s.toast}>
          <CircleCheck className="size-4" />
          {s.toast}
        </p>
      ) : null}
    </div>
  );
}

export function FlowDemo({ demo, ui }: { demo: FlowDemo; ui: CrmDemoUi }) {
  const reduce = useSyncExternalStore(subscribeMotion, prefersReducedMotion, reducedOnServer);
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [sIdx, setSIdx] = useState(0);
  const [typed, setTyped] = useState<Record<string, string>>({});
  const [typing, setTyping] = useState<string | null>(null);
  const [brief, setBrief] = useState<"intro" | "task" | "result" | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; click: boolean } | null>(null);
  const cursorRef = useRef(cursor);
  useEffect(() => {
    cursorRef.current = cursor;
  }, [cursor]);
  const clock = useBeatClock(playing);
  const at = clock.at;
  const stageRef = useRef<HTMLDivElement>(null);
  const beats = demo.beats;
  const beat = beats[index];

  const pointAt = useCallback((id: string) => {
    const stage = stageRef.current;
    const el = stage?.querySelector<HTMLElement>(`[data-fid="${id}"]`);
    if (!stage || !el) return;
    const dy = revealForCursor(el);
    const s = stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const target = { x: r.left + Math.min(r.width / 2, 120) - s.left, y: r.top + r.height / 2 - s.top - dy, click: false };
    if (cursorRef.current) {
      setCursor(target);
      return;
    }
    setCursor({ x: s.width * 0.5, y: s.height * 0.55, click: false });
    requestAnimationFrame(() => requestAnimationFrame(() => setCursor(target)));
  }, []);
  const click = useCallback(() => setCursor((c) => (c ? { ...c, click: true } : c)), []);

  const reset = useCallback(() => {
    clock.reset();
    setStarted(false);
    setIndex(0);
    setPlaying(false);
    setSIdx(0);
    setTyped({});
    setTyping(null);
    setCursor(null);
    setBrief(null);
  }, [clock]);

  useEffect(() => {
    if (!started) return;
    clock.reset();
    setSIdx(0);
    setTyped({});
    setTyping(null);
    setCursor(null);
    setBrief(null);
    const plan = planOf(beat);
    if (beat.t === "intro") {
      at(4000, () => setBrief("intro"));
    } else {
      let t = 0;
      if (beat.task) {
        setBrief("task");
        at(TASK_MS - 600, () => setBrief(null));
        t = TASK_MS;
      }
      t += 900;
      for (const s of beat.steps) {
        at(t, () => pointAt(s.target));
        at(t + 1400, click);
        let apply = t + 1900;
        if (s.type) {
          const text = s.type;
          const start = t + 2000;
          at(t + 1500, () => setTyping(s.target));
          for (let i = 1; i <= text.length; i++) {
            at(start + i * CHAR_MS, () => setTyped((m) => ({ ...m, [s.target]: text.slice(0, i) })));
          }
          apply = start + text.length * CHAR_MS + 700;
        }
        at(apply, () => {
          setTyping(null);
          setSIdx(s.to);
          setCursor((c) => (c ? { ...c, click: false } : c));
        });
        t = apply + HOLD_MS;
      }
      at(plan.lastApply + 600, () => setCursor(null));
      if (beat.result) at(plan.lastApply + 800, () => setBrief("result"));
    }
    if (reduce) {
      clock.flush();
      return;
    }
    at(plan.total, () => {
      if (index >= beats.length - 1) reset();
      else setIndex((i) => i + 1);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, started]);

  const start = useCallback(() => {
    setStarted(true);
    if (reduce) {
      setIndex(beats.length - 1);
      setPlaying(false);
      return;
    }
    setIndex(0);
    setPlaying(true);
  }, [reduce, beats.length]);
  const goTo = useCallback(
    (i: number) => {
      setIndex(Math.max(0, Math.min(i, beats.length - 1)));
      setPlaying(true);
    },
    [beats.length],
  );
  const atEnd = index === beats.length - 1;
  const person = demo.people[beat.who];
  const prev = index > 0 ? beats[index - 1] : null;
  const screenKey = beat.t === "screen" ? `s${index}` : `i${index}`;
  void prev;

  return (
    <div className="crm-stage fd-stage" data-beat={beat.t} ref={stageRef}>
      <div className="crm-win" key={`win-${screenKey}`}>
        {beat.t === "screen" ? (
          <>
            <div className="crm-tabs" aria-hidden="true">
              {beat.nav.map((n, i) => (
                <span key={n} className="crm-tab" data-active={i === beat.navActive ? "true" : undefined}>
                  {n}
                </span>
              ))}
            </div>
            <div className="crm-userbar">
              <span className="crm-user">
                <Avatar p={person} />
                <span className="crm-user-text">
                  <strong>{person.name}</strong>
                  <small>{person.role}</small>
                </span>
              </span>
            </div>
          </>
        ) : null}
        <div className="crm-body" data-variant={beat.t === "intro" ? "intro" : "docs"}>
          {beat.t === "intro" ? (
            <div className="crm-intro" data-side={person.side}>
              <div className="crm-intro-photo">
                <Image src={person.photo} alt={person.alt} width={1536} height={1024} sizes="(max-width: 1000px) 100vw, 900px" priority={index === 0} />
              </div>
              <div className="crm-intro-text">
                <p className="crm-intro-meet">{ui.meet}</p>
                <h3>
                  {person.name}
                  <span>{person.role}</span>
                </h3>
                <p className="crm-intro-line">{beat.line}</p>
              </div>
            </div>
          ) : (
            <div className="fd-wrap" key={sIdx} data-scroll-follow="">
              <ScreenView s={beat.screens[Math.min(sIdx, beat.screens.length - 1)]} typed={typed} typing={typing} />
            </div>
          )}
        </div>
      </div>

      {started && beat.t === "intro" && brief === "intro" ? <Brief at={person.side === "right" ? "left" : "intro"} c={beat.card} icon={<BellRing className="size-4" />} /> : null}
      {started && beat.t === "screen" && brief === "task" && beat.task ? (
        <div className="crm-brief-scrim">
          <Brief at="center" c={beat.task} icon={<ListChecks className="size-4" />} />
        </div>
      ) : null}
      {started && beat.t === "screen" && brief === "result" && beat.result ? (
        <div className="crm-brief-scrim">
          <Brief at="center" c={beat.result} icon={<CircleCheck className="size-4" />} />
        </div>
      ) : null}

      {cursor ? (
        <span className="crm-cursor" style={{ left: `${cursor.x}px`, top: `${cursor.y}px` }} data-click={cursor.click ? "true" : undefined} aria-hidden="true">
          <MousePointer2 className="size-5" />
        </span>
      ) : null}

      {!started ? (
        <div className="crm-overlay">
          <div className="crm-brief crm-brief-start">
            <p className="crm-brief-label">
              <Sparkles className="size-4" />
              {demo.start.label}
            </p>
            <p className="crm-brief-text">{demo.start.text}</p>
            <button type="button" className="crm-run" onClick={start}>
              <Play className="size-4" />
              {ui.run}
            </button>
          </div>
        </div>
      ) : null}

      {started && !reduce ? (
        <div className="crm-controls" role="group" aria-label={ui.controlsLabel}>
          <button type="button" className="crm-ctl" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label={ui.back}>
            <ChevronLeft className="size-4" />
          </button>
          {atEnd ? (
            <button type="button" className="crm-ctl crm-ctl-main" onClick={reset} aria-label={ui.replay}>
              <RotateCcw className="size-4" />
            </button>
          ) : (
            <button type="button" className="crm-ctl crm-ctl-main" onClick={() => setPlaying((p) => !p)} aria-label={playing ? ui.pause : ui.resume}>
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
          )}
          <button type="button" className="crm-ctl" onClick={() => goTo(index + 1)} disabled={atEnd} aria-label={ui.forward}>
            <ChevronRight className="size-4" />
          </button>
          <ol className="crm-dotsnav" aria-hidden="true">
            {beats.map((b, i) => (
              <li key={i} data-on={i <= index ? "true" : undefined} data-now={i === index ? "true" : undefined} />
            ))}
          </ol>
        </div>
      ) : null}
    </div>
  );
}
