'use client';

import { useEffect, useRef } from 'react';

type Metric = {
  value: string;
  label: string;
};

const metrics: Metric[] = [
  { value: '1,200+', label: 'Hectares surveyed' },
  { value: '85+', label: 'Structural audits completed' },
  { value: '340 km', label: 'Pipeline routes aligned' },
  { value: '6', label: 'Counties served' },
];

/** Split "1,200+" into { prefix: '', number: 1200, suffix: '+' } */
function parse(value: string) {
  const m = value.match(/^(\D*)([\d,]+)(.*)$/);
  if (!m) return null;
  return { prefix: m[1], number: Number(m[2].replace(/,/g, '')), suffix: m[3] };
}

const COUNT_MS = 1600;
const HOLD_MS = 7000;
const CYCLE_MS = COUNT_MS + HOLD_MS;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export default function MetricsBar() {
  const listRef = useRef<HTMLDListElement>(null);

  // On a loop: the figures count up from zero, hold for a few seconds, then count
  // up again. The loop pauses while the bar is off-screen. The real figures are in
  // the HTML, so search engines and no-JS visitors always see them.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const els = Array.from(list.querySelectorAll<HTMLElement>('[data-count]'));
    const parsed = els.map((el) => parse(el.dataset.count ?? ''));
    const show = (fraction: number) =>
      els.forEach((el, i) => {
        const p = parsed[i];
        if (!p) return;
        const n = Math.round(p.number * fraction);
        el.textContent = `${p.prefix}${n.toLocaleString('en-US')}${p.suffix}`;
      });
    show(0);

    let visible = false;
    let elapsed = 0;
    let last = 0;
    let raf = 0;
    let holding = false;

    const tick = (now: number) => {
      if (visible) {
        elapsed += last ? now - last : 0;
        const t = elapsed % CYCLE_MS;
        if (t < COUNT_MS) {
          holding = false;
          show(easeOut(t / COUNT_MS));
        } else if (!holding) {
          holding = true;
          show(1);
        }
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        last = 0;
      },
      { threshold: 0.5 }
    );
    io.observe(list);
    raf = requestAnimationFrame(tick);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      show(1);
    };
  }, []);

  return (
    <section aria-label="Track record" className="border-b border-line bg-white">
      <dl ref={listRef} className="mx-auto grid max-w-6xl grid-cols-2 px-6 lg:grid-cols-4">
        {metrics.map((metric, i) => (
          <div
            key={metric.label}
            className={`flex flex-col py-9 lg:py-11 ${i % 2 === 1 ? 'border-l border-line pl-6' : ''} ${
              i > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''
            } ${i > 1 ? 'border-t border-line lg:border-t-0' : ''}`}
          >
            <dt className="order-2 mt-1 text-sm text-slate">{metric.label}</dt>
            <dd
              data-count={metric.value}
              className="font-display order-1 text-3xl leading-tight font-extrabold text-blue tabular-nums sm:text-4xl"
            >
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
