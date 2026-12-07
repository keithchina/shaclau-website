import Link from 'next/link';

const whatsappHref = `https://wa.me/254719406262?text=${encodeURIComponent(
  "Hi Shaclau Enterprise Ltd, I'd like a quote for a project."
)}`;

type QuoteCTAProps = {
  title?: string;
  text?: string;
};

export default function QuoteCTA({
  title = 'Tell us about your site',
  text = 'Share the location and what you need — a subdivision, a set-out, a topographical survey or a structural audit — and we’ll come back with a quote.',
}: QuoteCTAProps) {
  return (
    <section className="bg-blue text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="rounded-md bg-beacon px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-beacon-dark"
          >
            Request a quote
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-white px-6 py-3.5 font-semibold text-blue transition-colors hover:bg-mist"
          >
            Chat on WhatsApp
          </a>
          <Link
            href="/services#subdivision-costs"
            className="basis-full text-sm font-semibold text-white underline decoration-beacon decoration-2 underline-offset-4 hover:text-beacon"
          >
            Subdividing land? Estimate the cost
          </Link>
        </div>
      </div>
    </section>
  );
}
