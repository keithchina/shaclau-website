'use client';

import Image from 'next/image';
import { useState } from 'react';
import PhotoViewer from '@/components/PhotoViewer';
import PlotPlanner from '@/components/PlotPlanner';
import { buildQuote, kes, type QuoteType } from '@/data/rates';

// Real quotations with the client's details hidden
const types: Record<
  QuoteType,
  { label: string; about: string; sample: { images: string[]; title: string; text: string } }
> = {
  cadastral: {
    label: 'Cadastral',
    about: 'A full cadastral survey, with a cadastral file processed at Survey of Kenya.',
    sample: {
      images: ['/images/quotation/sample-quotation.jpg'],
      title: 'Sample cadastral quotation: subdivision into 5 portions (client details hidden)',
      text: 'A 5-portion cadastral subdivision, with the client’s details hidden.',
    },
  },
  general: {
    label: 'General',
    about: 'Subdivision by mutation form and map amendment, with transfer to new owners if you need it.',
    sample: {
      images: ['/images/quotation/sample-general-1.jpg', '/images/quotation/sample-general-2.jpg'],
      title: 'Sample general quotation: 16 portions and transfer (client details hidden)',
      text: 'A 16-portion subdivision and transfer, with the client’s details hidden.',
    },
  },
};

export default function SubdivisionCalculator() {
  const [portions, setPortions] = useState(5);
  const [type, setType] = useState<QuoteType>('cadastral');
  const [withTransfer, setWithTransfer] = useState(true);
  const [sampleIndex, setSampleIndex] = useState<number | null>(null);

  const quote = buildQuote(type, portions, withTransfer);
  const { about, sample } = types[type];

  return (
    <>
      <section id="subdivision-costs" className="scroll-mt-16 bg-blue py-16 text-white lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl lg:text-5xl">
              What does it cost to subdivide land?
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/90">
              Shape the plot, choose how many portions you want and read off a guide price. We handle the whole
              process, from the official search to final government approval.
            </p>

            <fieldset className="mt-8 max-w-lg">
              <legend className="font-semibold">Type of quotation</legend>
              <div className="mt-3 grid grid-cols-2">
                {(Object.keys(types) as QuoteType[]).map((key) => (
                  <label
                    key={key}
                    className={`-ml-px flex min-h-12 cursor-pointer items-center justify-center border border-white/50 px-4 font-semibold first:ml-0 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-beacon ${
                      type === key ? 'bg-white text-blue' : 'hover:bg-white/10'
                    }`}
                  >
                    <input
                      type="radio"
                      name="quote-type"
                      value={key}
                      checked={type === key}
                      onChange={() => setType(key)}
                      className="sr-only"
                    />
                    {types[key].label}
                  </label>
                ))}
              </div>
              <p className="mt-3 leading-relaxed text-white/90">{about}</p>
              {type === 'general' && (
                <label className="mt-4 flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={withTransfer}
                    onChange={(e) => setWithTransfer(e.target.checked)}
                    className="mt-1 h-5 w-5 shrink-0 accent-beacon"
                  />
                  <span>
                    Include transfer to new owners
                    <span className="block text-sm text-white/80">You keep one portion and the rest are transferred.</span>
                  </span>
                </label>
              )}
              <p className="mt-4 text-sm text-white/80">Not sure which one your land needs? Ask us and we’ll advise.</p>
            </fieldset>

            <button
              type="button"
              onClick={() => setSampleIndex(0)}
              className="mt-8 flex max-w-lg items-center gap-5 text-left"
            >
              <span className="relative h-32 w-[5.6rem] shrink-0 bg-white">
                <Image src={sample.images[0]} alt="" fill sizes="90px" className="object-cover object-top" />
              </span>
              <span>
                <span className="font-semibold underline decoration-beacon decoration-2 underline-offset-4">
                  See a real {type} quotation
                </span>
                <span className="mt-2 block text-white/80">{sample.text}</span>
              </span>
            </button>
          </div>

          <PlotPlanner
            portions={portions}
            onPortions={setPortions}
            quoteType={type}
            transferred={quote.transferred}
            total={quote.total}
          />
        </div>
      </section>

      <section className="bg-mist py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              What’s in the {type} price
            </h3>
            <p className="mt-4 leading-relaxed text-slate">
              These are guide rates for {portions} portions. Your final quote depends on the location, land size and
              terrain, and on government fees at the time.
            </p>
            {type === 'general' && (
              <p className="mt-4 leading-relaxed text-slate">
                Fees exclude VAT.
                {quote.transferred > 0 &&
                  ' Stamp duty is paid separately to the Government, at 2% of the market value of each portion transferred. Spousal consent, where required, is provided by the client.'}
              </p>
            )}
          </div>

          <table className="w-full text-left text-ink">
            <caption className="sr-only">
              {types[type].label} subdivision cost breakdown for {portions} portions
            </caption>
            <thead className="border-b-2 border-ink">
              <tr>
                <th scope="col" className="py-3 pr-4 font-semibold">Item</th>
                <th scope="col" className="hidden py-3 pr-4 text-right font-semibold sm:table-cell">Rate</th>
                <th scope="col" className="py-3 text-right font-semibold">Amount</th>
              </tr>
            </thead>
            {quote.stages.map((stage) => (
              <tbody key={stage.title} className="divide-y divide-line">
                {quote.stages.length > 1 && (
                  <tr>
                    <th scope="rowgroup" colSpan={3} className="font-display pt-8 pb-3 text-lg font-bold text-blue">
                      {stage.title}
                    </th>
                  </tr>
                )}
                {stage.lines.map((l) => {
                  const times = l.charged === 'once' ? 'once' : `× ${l.qty}`;
                  return (
                    <tr key={l.name} className="align-top">
                      <th scope="row" className="py-3.5 pr-4 font-normal">
                        <span className="block font-semibold">{l.name}</span>
                        <span className="block text-slate">{l.detail}</span>
                        <span className="block text-slate tabular-nums sm:hidden">
                          {kes(l.rate)} {times}
                        </span>
                      </th>
                      <td className="hidden py-3.5 pr-4 text-right whitespace-nowrap text-slate tabular-nums sm:table-cell">
                        {kes(l.rate)} {times}
                      </td>
                      <td className="py-3.5 text-right font-semibold whitespace-nowrap tabular-nums">{kes(l.amount)}</td>
                    </tr>
                  );
                })}
                {quote.stages.length > 1 && (
                  <TotalRow label="Subtotal" amount={stage.subtotal} className="font-bold" />
                )}
              </tbody>
            ))}
            <tfoot className="border-t-2 border-ink">
              <TotalRow label="Estimated total" amount={quote.total} className="font-display text-xl font-extrabold text-blue" />
            </tfoot>
          </table>
        </div>
      </section>

      {sampleIndex !== null && (
        <PhotoViewer
          title={sample.title}
          images={sample.images}
          index={sampleIndex}
          onChange={setSampleIndex}
          onClose={() => setSampleIndex(null)}
        />
      )}
    </>
  );
}

function TotalRow({ label, amount, className }: { label: string; amount: number; className: string }) {
  return (
      <tr className={className}>
        <th scope="row" className="py-4 pr-4 text-left font-[inherit]">{label}</th>
        <td className="hidden sm:table-cell" />
        <td className="py-4 text-right whitespace-nowrap tabular-nums">{kes(amount)}</td>
      </tr>
  );
}
