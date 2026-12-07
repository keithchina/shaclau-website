'use client';

import dynamic from 'next/dynamic';

const LocationMap = dynamic(() => import('@/components/LocationMap'), {
  ssr: false,
  loading: () => <div className="w-full h-[26rem] animate-pulse rounded-lg bg-line/60" />,
});

export default function CoverageMapSection() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Based in Kitale, working across Kenya
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate">
            Our office is at Ambwere Plaza, Kitale. From here our field teams
            cover Trans-Nzoia, the North Rift and Western Kenya, and travel
            nationwide for larger projects. Tap a marker on the map to see
            the work we&rsquo;ve done there.
          </p>

          <dl className="mt-8 space-y-5 border-t border-line pt-8">
            <div>
              <dt className="text-sm text-slate">Office</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                Ambwere Plaza, Kitale, Trans-Nzoia County
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate">Phone</dt>
              <dd className="mt-0.5">
                <a href="tel:+254759388987" className="font-semibold text-blue hover:text-ink">
                  +254 759 388 987
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate">Email</dt>
              <dd className="mt-0.5">
                <a href="mailto:shaclaultd@gmail.com" className="font-semibold text-blue hover:text-ink">
                  shaclaultd@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate">Opening hours</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                Mon–Fri: 7:00 AM – 7:00 PM
                <br />
                Sat: 8:30 AM – 3:00 PM · Sun: closed
              </dd>
            </div>
          </dl>
        </div>

        <LocationMap showProjects />
      </div>
    </section>
  );
}
