'use client';

import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { MAX_PORTIONS, MIN_PORTIONS, clampPortions, kes, type QuoteType } from '@/data/rates';
import { area, bearing, centre, dist, isUsable, subdivide, type Pt, type Quad } from '@/lib/plot';

const W = 720;
const H = 540;
const START: Quad = [[176, 104], [520, 76], [566, 408], [204, 446]];
const NAMES = ['North-west', 'North-east', 'South-east', 'South-west'];

/** Metres per drawing unit. The same shape reads as a town plot, a small farm or a large one. */
const SIZES = [
  { label: 'Plot', scale: '1:500', m: 0.2, bar: 20 },
  { label: 'Small farm', scale: '1:1,000', m: 0.4, bar: 40 },
  { label: 'Large farm', scale: '1:2,500', m: 1, bar: 100 },
];

const path = (q: Pt[]) => `M${q.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`;

function formatArea(m2: number) {
  const ac = m2 / 4046.856;
  return { acres: `${ac.toFixed(ac < 10 ? 2 : 1)} acres`, ha: `${(m2 / 10000).toFixed(m2 < 100000 ? 3 : 2)} ha` };
}

type Props = {
  portions: number;
  onPortions: (n: number) => void;
  quoteType: QuoteType;
  /** How many portions change owner; 0 when there is no transfer */
  transferred: number;
  total: number;
};

export default function PlotPlanner({ portions, onPortions, quoteType, transferred, total }: Props) {
  const [quad, setQuad] = useState<Quad>(START);
  const [size, setSize] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const { m, scale, bar } = SIZES[size];
  const pieces = useMemo(() => subdivide(quad, portions), [quad, portions]);
  const m2 = area(quad) * m * m;
  const whole = formatArea(m2);
  const each = formatArea(m2 / portions);
  const mid = centre(quad);

  function move(i: number, to: Pt) {
    const next = quad.map((p) => [...p]) as Quad;
    next[i] = [Math.min(W - 62, Math.max(62, to[0])), Math.min(H - 54, Math.max(54, to[1]))];
    if (isUsable(next)) setQuad(next);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (active === null || !svgRef.current) return;
    const ctm = svgRef.current.getScreenCTM();
    if (!ctm) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    move(active, [p.x, p.y]);
  }

  function onKey(e: React.KeyboardEvent, i: number) {
    const step = e.shiftKey ? 25 : 5;
    const by: Record<string, Pt> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const d = by[e.key];
    if (!d) return;
    e.preventDefault();
    move(i, [quad[i][0] + d[0], quad[i][1] + d[1]]);
  }

  const quoteHref = `/contact?${new URLSearchParams({
    quote: quoteType,
    transfer: String(transferred),
    portions: String(portions),
    area: whole.acres,
  })}`;

  const whatsappHref = `https://wa.me/254719406262?text=${encodeURIComponent(
    `Hi Shaclau, I'd like a ${quoteType} quotation to subdivide about ${whole.acres} into ${portions} portions${
      transferred ? `, with ${transferred} transferred to new owners` : ''
    }. The website estimate was ${kes(total)}.`
  )}`;

  const barUnits = bar / m;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border border-b-0 border-white/40 px-4 py-3 sm:px-5">
        <p className="text-[15px] font-semibold">Drag the orange beacons to match your land</p>
        <div role="group" aria-label="Size of the land" className="flex">
          {SIZES.map((s, i) => (
            <button
              key={s.label}
              type="button"
              aria-pressed={size === i}
              onClick={() => setSize(i)}
              className={`-ml-px h-10 border border-white/40 px-3 text-sm font-medium first:ml-0 ${
                size === i ? 'bg-white text-blue' : 'text-white hover:bg-white/10'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="plan block w-full border border-white/40 select-none"
        onPointerMove={onPointerMove}
        onPointerUp={() => setActive(null)}
        onPointerCancel={() => setActive(null)}
        role="group"
        aria-label={`Sketch plan of a ${whole.acres} plot split into ${portions} equal portions`}
      >
        {/* Grid crosses, as on a survey sheet */}
        <g stroke="#fff" strokeOpacity="0.38" strokeWidth="1" aria-hidden="true">
          {Array.from({ length: 7 * 5 }, (_, k) => {
            const x = 60 + (k % 7) * 100;
            const y = 70 + Math.floor(k / 7) * 100;
            return <path key={k} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} />;
          })}
        </g>

        <g aria-hidden="true">
          <path d={path(quad)} fill="#fff" fillOpacity="0.09" />
          <g className="plan-cuts" stroke="#fff" strokeOpacity="0.85" fill="none">
            {pieces.map((p, i) => (
              <path key={i} d={path(p)} />
            ))}
          </g>
          {portions <= 24 && (
            <g className="plan-number">
              {pieces.map((p, i) => {
                const [x, y] = centre(p);
                return (
                  <text key={i} x={x} y={y} dy="0.36em">
                    {i + 1}
                  </text>
                );
              })}
            </g>
          )}
          <path className="plan-boundary" d={path(quad)} fill="none" stroke="#fff" strokeLinejoin="round" pathLength={100} />

          {quad.map((a, i) => {
            const b = quad[(i + 1) % 4];
            const [x, y]: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
            const len = dist(a, b);
            // Unit normal pointing away from the plot
            let n: Pt = [(b[1] - a[1]) / len, -(b[0] - a[0]) / len];
            if (n[0] * (x - mid[0]) + n[1] * (y - mid[1]) < 0) n = [-n[0], -n[1]];
            let turn = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
            if (turn > 90 || turn < -90) turn += 180;
            return (
              <g key={i} className="plan-label" transform={`translate(${x + n[0] * 24} ${y + n[1] * 24}) rotate(${turn})`}>
                <text dy="0.36em">
                  {(len * m).toFixed(1)} m
                  <tspan className="plan-bearing" dx="10">
                    {bearing(a, b)}
                  </tspan>
                </text>
              </g>
            );
          })}

          {/* North arrow */}
          <g transform="translate(668 62)" stroke="#fff" fill="none" strokeWidth="1.5">
            <path d="M0 30V-22M0 -30l-8 20 8-6 8 6z" fill="#fff" />
            <text className="plan-static" y="50" textAnchor="middle" stroke="none">N</text>
          </g>

          {/* Scale bar */}
          <g transform={`translate(40 ${H - 26})`} className="plan-static">
            <path d={`M0 -6V0H${barUnits}V-6M${barUnits / 2} -4V0`} fill="none" stroke="#fff" strokeWidth="1.5" />
            <text x={barUnits + 10} y="3">{bar} m</text>
          </g>
          <text className="plan-static" x={W - 40} y={H - 23} textAnchor="end">
            Scale {scale}
          </text>
        </g>

        {quad.map(([x, y], i) => (
          <g
            key={i}
            className={`beacon ${active === i ? 'is-active' : ''}`}
            style={{ '--i': i } as React.CSSProperties}
            transform={`translate(${x} ${y})`}
            tabIndex={0}
            role="button"
            aria-label={`${NAMES[i]} beacon. Use the arrow keys to move it.`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setActive(i);
            }}
            onKeyDown={(e) => onKey(e, i)}
          >
            <circle r="40" fill="transparent" />
            <circle className="beacon-ring" r="17" fill="none" stroke="#f5a21d" strokeWidth="2" />
            <circle r="10" fill="#f5a21d" stroke="#0b3f94" strokeWidth="3" />
            <circle r="2.5" fill="#0a1f47" />
          </g>
        ))}
      </svg>

      {/* Title block */}
      <div className="grid grid-cols-2 border border-t-0 border-white/40 md:grid-cols-[1fr_1fr_1.35fr]">
        <div className="border-r border-white/40 p-4 sm:p-5">
          <p className="text-sm text-white/80">Land area</p>
          <p className="mt-1 text-xl font-bold tabular-nums sm:text-2xl">{whole.acres}</p>
          <p className="text-sm text-white/80 tabular-nums">{whole.ha}</p>
        </div>
        <div className="p-4 sm:p-5 md:border-r md:border-white/40">
          <p className="text-sm text-white/80" id="planner-portions">Portions</p>
          <div className="mt-1 flex items-center" role="group" aria-labelledby="planner-portions">
            <Step label="One portion fewer" disabled={portions <= MIN_PORTIONS} onClick={() => onPortions(clampPortions(portions - 1))}>
              −
            </Step>
            <output className="w-11 text-center text-2xl font-bold tabular-nums">{portions}</output>
            <Step label="One portion more" disabled={portions >= MAX_PORTIONS} onClick={() => onPortions(clampPortions(portions + 1))}>
              +
            </Step>
          </div>
          <p className="mt-1 text-sm text-white/80 tabular-nums">{each.acres} each</p>
        </div>
        <div className="col-span-2 border-t border-white/40 p-4 sm:p-5 md:col-span-1 md:border-t-0">
          <p className="text-sm text-white/80">{transferred ? 'Indicative cost, with transfer' : 'Indicative cost to subdivide'}</p>
          <p className="mt-1 text-2xl font-bold text-beacon tabular-nums sm:text-3xl" aria-live="polite">
            {kes(total)}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border border-t-0 border-white/40 p-4 sm:px-5">
        <Link href={quoteHref} className="bg-beacon px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-beacon-dark">
          Get a quote for this plot
        </Link>
        <a
          className="font-semibold underline decoration-beacon decoration-2 underline-offset-4 hover:text-beacon"
          target="_blank"
          rel="noopener noreferrer"
          href={whatsappHref}
        >
          Send it on WhatsApp
        </a>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-white/80">
        A sketch, not a survey. The final layout and price may vary with distance, land size, terrain, access roads and government fees.
      </p>
    </div>
  );
}

function Step({ label, disabled, onClick, children }: { label: string; disabled: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center border border-white/50 text-xl font-semibold hover:bg-white/10 disabled:opacity-40"
    >
      {children}
    </button>
  );
}
