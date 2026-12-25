import { useEffect, useRef, useState } from 'react';
import Mark from '../../../components/feature/Mark';

const EXCHANGES = [
  {
    question: 'How does a line-following robot see the line?',
    answer:
      'Light sensors underneath measure reflected light. A dark line reflects less, so the robot knows which way to steer.',
  },
  {
    question: 'How does AI learn to recognise objects?',
    answer: 'It studies many labelled pictures, finds patterns that repeat, and uses them to judge a new picture.',
  },
  {
    question: 'Why is Art part of STEAM?',
    answer:
      'Design shapes how a creation looks, feels and helps people. It turns a working machine into a useful one.',
  },
];

const THINKING_MS = 500;
const LETTER_MS = 20;

const Avatar = () => (
  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-spark">
    <Mark className="h-4 w-4" />
  </span>
);

const questionBubble = 'ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ink px-4 py-3 text-white';
const answerBubble = 'max-w-[85%] rounded-2xl rounded-bl-md border border-line bg-paper px-4 py-3';

/**
 * Signature experience 6. A scripted conversation: there is no model, no typing box and no
 * network request, so nothing about the visitor is collected.
 */
export default function AskTheAI() {
  const [asked, setAsked] = useState<{ index: number; turn: number } | null>(null);
  /** Letters of the answer shown so far; -1 while the typing dots are up. */
  const [typed, setTyped] = useState(-1);
  const panelRef = useRef<HTMLDivElement>(null);

  const exchange = asked ? EXCHANGES[asked.index] : null;

  const ask = (index: number) => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTyped(still ? EXCHANGES[index].answer.length : -1);
    setAsked((now) => ({ index, turn: (now?.turn ?? 0) + 1 }));
  };

  // Play the first question once, when the panel comes into view, so it never sits empty.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || asked || !('IntersectionObserver' in window)) return;
    const seen = new IntersectionObserver(([entry]) => entry.isIntersecting && ask(0), { threshold: 0.6 });
    seen.observe(panel);
    return () => seen.disconnect();
  }, [asked]);

  useEffect(() => {
    if (!exchange || typed >= exchange.answer.length) return;
    const timer = setTimeout(() => setTyped(typed + 1), typed < 0 ? THINKING_MS : LETTER_MS);
    return () => clearTimeout(timer);
  }, [exchange, typed]);

  return (
    <section id="ask-ai" className="section bg-paper" aria-labelledby="ask-ai-title">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <h2 id="ask-ai-title" className="h2 text-center lg:text-left">
          See how students learn with AI
        </h2>

        <div ref={panelRef} className="card mx-auto w-full max-w-2xl overflow-hidden">
          <p className="flex items-center gap-2 border-b border-line px-5 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-amber-text sm:px-6">
            <Mark />
            Sample interaction
          </p>

          {/* All exchanges share one grid cell, so the panel is always as tall as the longest. */}
          <div className="grid p-5 sm:p-6">
            {EXCHANGES.map((item) => (
              <div key={item.question} className="invisible col-start-1 row-start-1 space-y-4" aria-hidden="true">
                <p className={questionBubble}>{item.question}</p>
                <div className="flex items-end gap-3">
                  <span className="w-8 shrink-0" />
                  <p className={answerBubble}>{item.answer}</p>
                </div>
              </div>
            ))}

            <div className="col-start-1 row-start-1 space-y-4" data-conversation>
              {exchange && (
                <>
                  <p key={`q${asked!.turn}`} className={`message-pop ${questionBubble}`}>
                    {exchange.question}
                  </p>
                  <div className="flex items-end gap-3" aria-hidden="true">
                    <Avatar />
                    {typed < 0 ? (
                      <p className={`${answerBubble} flex gap-1.5 py-[1.15rem]`} data-thinking>
                        {[0, 1, 2].map((i) => (
                          <span key={i} className="typing-dot h-2 w-2 rounded-full bg-slate" style={{ animationDelay: `${i * 140}ms` }} />
                        ))}
                      </p>
                    ) : (
                      <p className={answerBubble} data-answer>
                        {exchange.answer.slice(0, typed)}
                        {/* Keeps the bubble at its final size so words do not jump between lines. */}
                        <span className="invisible">{exchange.answer.slice(typed)}</span>
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
            {/* Screen readers get each answer once, in full, instead of letter by letter. */}
            <p className="sr-only" aria-live="polite">
              {exchange?.answer}
            </p>
          </div>

          <div className="flex flex-col gap-2 border-t border-line p-4 sm:items-start sm:p-5">
            {EXCHANGES.map((item, i) => (
              <button
                key={item.question}
                type="button"
                aria-pressed={asked?.index === i}
                onClick={() => ask(i)}
                className="min-h-[44px] rounded-full border border-line bg-white px-4 py-2 text-left text-sm font-medium transition-colors hover:border-spark hover:bg-spark-soft aria-pressed:border-spark aria-pressed:bg-spark-soft"
              >
                {item.question}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
