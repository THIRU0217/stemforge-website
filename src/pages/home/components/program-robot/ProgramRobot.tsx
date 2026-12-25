import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import RobotBoard from './RobotBoard';
import { COMMANDS, MAX_STEPS, START, describe, step, type Command, type Pose } from './robotGame';

const STEP_MS = 560;
const info = (command: Command) => COMMANDS.find((c) => c.id === command)!;

interface Item {
  id: number;
  command: Command;
}

interface Drag {
  command: Command;
  /** Position in the program, or null when dragged from the block list. */
  from: number | null;
  x: number;
  y: number;
  moved: boolean;
}

const tile =
  'flex min-h-[60px] w-full select-none flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-center text-[11px] font-semibold leading-tight sm:text-xs';

const Face = ({ command }: { command: Command }) => (
  <>
    <i className={`${info(command).icon} text-lg leading-none`} aria-hidden="true" />
    <span>{info(command).label}</span>
  </>
);

/**
 * Signature experience 5. Visitors build a short program by tapping, dragging or using the
 * keyboard, then watch the robot follow it. Everything happens in the page; nothing is stored.
 */
export default function ProgramRobot() {
  const [program, setProgram] = useState<Item[]>([]);
  const [pose, setPose] = useState<Pose>(START);
  /** Number of blocks already carried out, or null when the robot is not running. */
  const [cursor, setCursor] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const [message, setMessage] = useState('');
  const [ghost, setGhost] = useState<{ command: Command; x: number; y: number } | null>(null);

  const nextId = useRef(0);
  const drag = useRef<Drag | null>(null);
  const justDragged = useRef(false);
  const boardRef = useRef<HTMLDivElement>(null);
  const programRef = useRef<HTMLOListElement>(null);
  const paletteRef = useRef<HTMLDivElement>(null);

  const running = cursor !== null;
  const full = program.length >= MAX_STEPS;

  useEffect(() => {
    if (cursor === null) return;
    const timer = setTimeout(() => {
      if (pose.holding || cursor >= program.length) {
        setCursor(null);
        if (!pose.holding) setMessage(describe(pose));
        return;
      }
      setPose(step(pose, program[cursor].command));
      setCursor(cursor + 1);
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [cursor, pose, program]);

  const toStart = () => {
    setPose(START);
    setRun((n) => n + 1);
    setCursor(null);
  };

  /** Any change to the program puts the robot back at the start. */
  const edit = (change: (now: Item[]) => Item[]) => {
    if (running) return;
    toStart();
    setProgram(change);
  };

  const add = (command: Command, at = program.length) => {
    if (running || full) return;
    const item = { id: nextId.current++, command };
    edit((now) => [...now.slice(0, at), item, ...now.slice(at)]);
    setMessage(`${info(command).label}, step ${Math.min(at, program.length) + 1}`);
  };

  const remove = (index: number) => {
    if (running) return;
    edit((now) => now.filter((_, i) => i !== index));
    setMessage(`Removed ${info(program[index].command).label}`);
  };

  const moveItem = (from: number, to: number) => {
    if (running || to < 0 || to >= program.length || from === to) return;
    edit((now) => {
      const next = [...now];
      next.splice(to, 0, ...next.splice(from, 1));
      return next;
    });
    setMessage(`${info(program[from].command).label}, step ${to + 1}`);
  };

  const focusStep = (index: number) =>
    requestAnimationFrame(() => {
      const blocks = programRef.current?.querySelectorAll('button');
      const next = blocks?.[Math.min(index, blocks.length - 1)];
      (next ?? paletteRef.current?.querySelector('button'))?.focus();
    });

  const onStepKey = (e: KeyboardEvent, index: number) => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      remove(index);
      focusStep(index);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const to = index + (e.key === 'ArrowLeft' ? -1 : 1);
      if (to < 0 || to >= program.length) return;
      moveItem(index, to);
      focusStep(to);
    }
  };

  // Dragging uses pointer events, which work for mouse, pen and touch alike.
  const dragHandlers = (command: Command, from: number | null) => ({
    onPointerDown: (e: PointerEvent<HTMLButtonElement>) => {
      if (running || e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { command, from, x: e.clientX, y: e.clientY, moved: false };
    },
    onPointerMove: (e: PointerEvent) => {
      const d = drag.current;
      if (!d || (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8)) return;
      d.moved = true;
      setGhost({ command: d.command, x: e.clientX, y: e.clientY });
    },
    onPointerUp: (e: PointerEvent) => {
      const d = drag.current;
      drag.current = null;
      setGhost(null);
      if (!d?.moved) return;
      // The click that follows a drag must not also count. Cleared straight after, so that a
      // later keyboard press is not swallowed.
      justDragged.current = true;
      setTimeout(() => (justDragged.current = false));
      const target = document.elementFromPoint(e.clientX, e.clientY);
      if (target && programRef.current?.contains(target)) {
        const slot = target.closest('[data-slot]');
        const at = slot ? Number(slot.getAttribute('data-slot')) : program.length;
        if (d.from === null) add(d.command, at);
        else moveItem(d.from, Math.min(at, program.length - 1));
      } else if (d.from !== null) {
        remove(d.from); // dragged out of the program
      }
    },
    onPointerCancel: () => {
      drag.current = null;
      setGhost(null);
    },
  });

  const start = () => {
    if (running || !program.length) return;
    toStart();
    setMessage('');
    setCursor(0);
    boardRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };

  const reset = () => {
    toStart();
    setProgram([]);
    setMessage('');
  };

  return (
    <section id="program-robot" className="on-dark section bg-ink text-white" aria-labelledby="program-robot-title">
      <div className="wrap">
        <div className="mb-8 text-center lg:mb-12">
          <h2 id="program-robot-title" className="h2 mb-3">
            Try it: program the robot
          </h2>
          <p className="text-base text-mist md:text-lg">Arrange the blocks and press Run.</p>
        </div>

        <div className="mx-auto grid max-w-md gap-5 lg:max-w-5xl lg:grid-cols-[min(480px,62vh)_minmax(0,1fr)] lg:items-center lg:gap-12">
          <div ref={boardRef} className="relative overflow-hidden rounded-card border border-white/10 bg-white/[0.03]">
            <RobotBoard pose={pose} move={cursor ?? -1} run={run} />
            <div role="status" className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center px-4">
              {pose.holding && (
                <p className="message-pop rounded-full bg-spark px-6 py-3 font-display text-lg font-medium text-ink shadow-soft">
                  Mission complete!
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div ref={paletteRef} className="grid grid-cols-4 gap-2 sm:gap-3">
              {COMMANDS.map((command) => (
                <button
                  key={command.id}
                  type="button"
                  data-command={command.id}
                  aria-disabled={running || full}
                  className={`${tile} touch-none bg-white text-ink transition hover:bg-spark-soft aria-disabled:cursor-not-allowed aria-disabled:opacity-40 ${
                    running || full ? '' : 'cursor-grab'
                  }`}
                  onClick={() => !justDragged.current && add(command.id)}
                  {...dragHandlers(command.id, null)}
                >
                  <Face command={command.id} />
                </button>
              ))}
            </div>

            <ol
              ref={programRef}
              className="grid grid-cols-4 gap-2 rounded-card border border-dashed border-white/25 p-2 sm:gap-3 sm:p-3"
            >
              {Array.from({ length: MAX_STEPS }, (_, i) => {
                const item = program[i];
                const current = running && cursor === i + 1;
                return (
                  <li key={item?.id ?? `empty-${i}`} data-slot={i} aria-hidden={!item}>
                    {item ? (
                      <button
                        type="button"
                        data-step={item.command}
                        aria-label={`Remove ${info(item.command).label}, step ${i + 1}`}
                        aria-current={current ? 'step' : undefined}
                        aria-disabled={running}
                        className={`${tile} relative h-full touch-none text-ink transition-colors ${
                          current ? 'bg-spark' : 'bg-spark-soft'
                        } ${running ? '' : 'cursor-grab'}`}
                        onClick={(e) => {
                          if (justDragged.current) return;
                          remove(i);
                          if (e.detail === 0) focusStep(i); // keyboard: keep focus in the program
                        }}
                        onKeyDown={(e) => onStepKey(e, i)}
                        {...dragHandlers(item.command, i)}
                      >
                        <Face command={item.command} />
                        {!running && <i className="ri-close-line absolute right-1 top-0.5 text-slate" aria-hidden="true" />}
                      </button>
                    ) : (
                      <div className={`${tile} h-full border border-white/10 text-white/50`}>{i + 1}</div>
                    )}
                  </li>
                );
              })}
            </ol>

            <div className="flex gap-3">
              <button
                type="button"
                className="btn btn-spark flex-1 aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
                aria-disabled={running || !program.length}
                onClick={start}
              >
                <i className="ri-play-fill" aria-hidden="true" />
                Run
              </button>
              <button type="button" className="btn btn-on-dark flex-1" onClick={reset}>
                <i className="ri-restart-line" aria-hidden="true" />
                Reset
              </button>
            </div>

            <p className="sr-only" aria-live="polite">
              {message}
            </p>
          </div>
        </div>
      </div>

      {ghost && (
        <div
          className={`${tile} pointer-events-none fixed z-[60] !w-[88px] -translate-x-1/2 -translate-y-1/2 bg-spark text-ink shadow-lg`}
          style={{ left: ghost.x, top: ghost.y }}
          aria-hidden="true"
        >
          <Face command={ghost.command} />
        </div>
      )}
    </section>
  );
}
