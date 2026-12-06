import Image from 'next/image';
import Link from 'next/link';

/*
  The hero photo is shown at a fixed 4:3 ratio (same as the source image),
  so the reticle can be pinned to the GNSS antenna with percentages.
*/
const ANTENNA = { left: '36%', top: '40%' };

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <ContourPattern />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-24">
        <div>
          <p className="text-sm font-medium text-beacon">
            Kitale, Trans-Nzoia... Serving the North Rift, Western Kenya and beyond
          </p>

          <h1 className="font-display mt-5 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.6rem]">
            Surveys, structures and maps you can build on.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">
            Shaclau Enterprise Ltd turns raw terrain and site data into
            cadastral certainty, structural assurance and maps you can act on,
            for county governments, developers and landowners across Kenya.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-md bg-beacon px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-beacon-dark"
            >
              Request a survey quote
            </Link>
            <Link
              href="/projects"
              className="rounded-md border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:border-white hover:bg-white/5"
            >
              See completed projects
            </Link>
          </div>
        </div>

        <figure className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-white/15">
            <Image
              src="/images/projects/topographical-bomet/01.jpg"
              alt="RTK GNSS receiver on a tripod during a topographical survey at the DCC office, Bomet"
              fill
              preload
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
            {/* Gentle shade so the reticle reads against the bright sky */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />

            <Reticle />
          </div>

          <figcaption className="reticle-tag absolute -bottom-4 left-4 right-4 rounded-lg bg-white px-4 py-3 text-ink shadow-xl shadow-ink/30 sm:left-auto sm:right-6 sm:max-w-xs">
            <span className="block text-xs font-semibold text-blue">Topographical survey</span>
            <span className="mt-0.5 block text-sm">DCC office, Bomet. RTK GNSS, survey-grade accuracy</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Reticle() {
  return (
    <svg
      className="reticle pointer-events-none absolute overflow-visible h-28 w-28 sm:h-36 sm:w-36"
      style={{ left: ANTENNA.left, top: ANTENNA.top }}
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="34" fill="none" stroke="#f5a21d" strokeWidth="2" />
      <circle cx="50" cy="50" r="46" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 5" opacity="0.8" />
      {/* cross hairs with a gap in the middle */}
      <g stroke="#f5a21d" strokeWidth="2" strokeLinecap="round">
        <line x1="50" y1="4" x2="50" y2="38" />
        <line x1="50" y1="62" x2="50" y2="96" />
        <line x1="4" y1="50" x2="38" y2="50" />
        <line x1="62" y1="50" x2="96" y2="50" />
      </g>
      <circle cx="50" cy="50" r="2.5" fill="#f5a21d" />
      <circle className="reticle-pulse" cx="50" cy="50" r="34" fill="none" stroke="#f5a21d" strokeWidth="3" />
    </svg>
  );
}

function ContourPattern() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g className="contour-drift">
      {[40, 80, 120, 160, 200, 240, 280].map((r, i) => (
        <path
          key={r}
          d={`M ${-50 + i * 10} 500 C ${150 + i * 20} ${400 - r}, ${500 - i * 15} ${420 - r}, ${850 - i * 10} ${180 - i * 20}`}
          fill="none"
          stroke="#2f63c4"
          strokeWidth="1.5"
        />
      ))}
      </g>
    </svg>
  );
}
