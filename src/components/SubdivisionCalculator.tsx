'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import PhotoViewer from '@/components/PhotoViewer';

// A real quotation with the client's details blurred out
const SAMPLE_QUOTE = '/images/quotation/sample-quotation.jpg';

/*
  Indicative subdivision rates (KES). One-off items are charged once;
  everything else is charged per new portion. Update the figures here.
*/
type Item = {
  name: string;
  detail: string;
  rate: number;
  perPortion: boolean;
};

const items: Item[] = [
  { name: 'Official search', detail: 'Confirms ownership and any restrictions at the land registry', rate: 2000, perPortion: false },
  { name: 'Subdivision scheme plan', detail: 'The proposed layout of the new portions', rate: 10000, perPortion: true },
  { name: 'Physical planning approval', detail: 'County planning approval of the scheme', rate: 15000, perPortion: true },
  { name: 'Ground truthing and survey', detail: 'Field survey and placing beacons on the ground', rate: 50000, perPortion: true },
  { name: 'Processing at Survey of Kenya', detail: 'Submission and checking of the survey at the Director of Surveys', rate: 60000, perPortion: true },
  { name: 'Form 4 printing', detail: 'Printing of the Form 4 documents', rate: 6000, perPortion: true },
  { name: 'Cadastral file preparation', detail: 'Compiling the survey records and computations', rate: 30000, perPortion: true },
  { name: 'Land Control Board approval', detail: 'Consent to subdivide from the Land Control Board', rate: 5000, perPortion: true },
  { name: 'County and national government approval', detail: 'Final approvals from both levels of government', rate: 15000, perPortion: true },
  { name: 'Miscellaneous expenses', detail: 'Transport, printing and other incidentals', rate: 10000, perPortion: true },
];

const MIN = 2;
const MAX = 50;
const kes = (n: number) => `KES ${n.toLocaleString('en-KE')}`;

export default function SubdivisionCalculator() {
  const [portions, setPortions] = useState(5);
  const [showSample, setShowSample] = useState(false);
  const lines = items.map((item) => {
    const qty = item.perPortion ? portions : 1;
    return { ...item, qty, amount: item.rate * qty };
  });
  const total = lines.reduce((sum, l) => sum + l.amount, 0);

  const set = (n: number) => setPortions(Math.min(MAX, Math.max(MIN, Math.round(n) || MIN)));

  const whatsappHref = `https://wa.me/254719406262?text=${encodeURIComponent(
    `Hi Shaclau, I'd like a quote to subdivide my land into ${portions} portions. The website estimate was ${kes(total)}.`
  )}`;

  return (
    <section id="subdivision-costs" className="scroll-mt-16 bg-ink py-20 text-white lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Controls and total */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
            What does a subdivision cost?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/75">
            We handle the whole process, from the official search to final
            government approval. Choose how many portions you want and see an
            estimate.
          </p>

          <div className="mt-8">
            <label htmlFor="portions" className="block text-sm font-semibold text-white/80">
              Number of new portions
            </label>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => set(portions - 1)}
                disabled={portions <= MIN}
                aria-label="One portion fewer"
                className="flex h-12 w-12 items-center justify-center rounded-md bg-white/10 text-2xl font-bold hover:bg-white/20 disabled:opacity-40"
              >
                −
              </button>
              <input
                id="portions"
                type="number"
                inputMode="numeric"
                min={MIN}
                max={MAX}
                value={portions}
                onChange={(e) => set(Number(e.target.value))}
                className="h-12 w-20 rounded-md border border-white/20 bg-white text-center font-display text-xl font-extrabold text-ink tabular-nums outline-none focus:ring-2 focus:ring-beacon"
              />
              <button
                type="button"
                onClick={() => set(portions + 1)}
                disabled={portions >= MAX}
                aria-label="One portion more"
                className="flex h-12 w-12 items-center justify-center rounded-md bg-white/10 text-2xl font-bold hover:bg-white/20 disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-white/5 p-6 ring-1 ring-white/10">
            <p className="text-sm text-white/70">Estimated total for {portions} portions</p>
            <p className="font-display mt-1 text-4xl font-extrabold text-beacon tabular-nums" aria-live="polite">
              {kes(total)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              This is an indicative estimate. Your final quote depends on the
              location, land size and terrain, and on government fees at the
              time.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-md bg-beacon px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-beacon-dark"
            >
              Request an exact quote
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:border-white hover:bg-white/5"
            >
              Send this on WhatsApp
            </a>
          </div>

          {/* Sample quotation */}
          <button
            type="button"
            onClick={() => setShowSample(true)}
            className="group mt-10 flex w-full items-center gap-4 rounded-xl bg-white/5 p-3 text-left ring-1 ring-white/10 transition-colors hover:bg-white/10"
          >
            <span className="relative h-24 w-[4.25rem] shrink-0 overflow-hidden rounded-md bg-white">
              <Image
                src={SAMPLE_QUOTE}
                alt=""
                fill
                sizes="68px"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110"
              />
            </span>
            <span>
              <span className="block font-semibold">See a real quotation</span>
              <span className="mt-1 block text-sm leading-relaxed text-white/60">
                A 5-portion subdivision we quoted for, with the client&rsquo;s
                details hidden.
              </span>
            </span>
          </button>
        </div>

        {/* Breakdown */}
        <div>
          <h3 className="font-display text-lg font-bold text-beacon">What&rsquo;s included</h3>
          <table className="mt-4 w-full text-left">
            <caption className="sr-only">Subdivision cost breakdown for {portions} portions</caption>
            <thead className="border-b border-white/15 text-sm text-white/60">
              <tr>
                <th scope="col" className="py-3 pr-4 font-medium">Item</th>
                <th scope="col" className="hidden py-3 pr-4 text-right font-medium sm:table-cell">Rate</th>
                <th scope="col" className="py-3 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {lines.map((l) => (
                <tr key={l.name} className="align-top">
                  <td className="py-4 pr-4">
                    <span className="block font-semibold">{l.name}</span>
                    <span className="mt-0.5 block text-sm text-white/60">{l.detail}</span>
                    <span className="mt-1 block text-sm text-white/60 tabular-nums sm:hidden">
                      {kes(l.rate)} {l.perPortion ? `× ${l.qty}` : '(once)'}
                    </span>
                  </td>
                  <td className="hidden py-4 pr-4 text-right text-sm whitespace-nowrap text-white/70 tabular-nums sm:table-cell">
                    {kes(l.rate)}
                    <span className="block text-white/50">{l.perPortion ? `× ${l.qty} portions` : 'once'}</span>
                  </td>
                  <td className="py-4 text-right font-semibold whitespace-nowrap tabular-nums">
                    {kes(l.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-beacon">
                <th scope="row" className="py-4 pr-4 text-left font-display font-bold sm:hidden">
                  Estimated total
                </th>
                <th scope="row" colSpan={2} className="hidden py-4 pr-4 text-left font-display font-bold sm:table-cell">
                  Estimated total
                </th>
                <td className="py-4 text-right font-display text-lg font-extrabold whitespace-nowrap text-beacon tabular-nums">
                  {kes(total)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {showSample && (
        <PhotoViewer
          title="Sample quotation: subdivision into 5 portions (client details hidden)"
          images={[SAMPLE_QUOTE]}
          index={0}
          onChange={() => {}}
          onClose={() => setShowSample(false)}
        />
      )}
    </section>
  );
}
