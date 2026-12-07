'use client';

import dynamic from 'next/dynamic';
import ContactForm from '@/components/ContactForm';
import PageHeader from '@/components/PageHeader';

// Leaflet needs the browser window, so the map loads on the client only
const ContactMap = dynamic(() => import('@/components/LocationMap'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[26rem] w-full animate-pulse items-center justify-center rounded-lg bg-line/60 text-sm text-slate">
      Loading map…
    </div>
  ),
});

const whatsappHref = `https://wa.me/254719406262?text=${encodeURIComponent(
  "Hi Shaclau Enterprise Ltd, I'd like to enquire about a project."
)}`;

const officeCoordinates = '1.0149396439395928,35.00065476779693';
const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${officeCoordinates}`;

const details = [
  {
    label: 'Address',
    value: 'Ambwere Plaza, Kitale\nTrans-Nzoia County, Kenya',
    href: googleMapsDirectionsUrl,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    label: 'Coverage',
    value: 'Trans-Nzoia, North Rift,\nWestern Kenya & Nationwide',
    href: undefined,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 010 18 15 15 0 010-18z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'shaclaultd@gmail.com',
    href: 'mailto:shaclaultd@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '+254 759 388 987',
    href: 'tel:+254759388987',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h1.5a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106a1.125 1.125 0 00-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97a1.125 1.125 0 00.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
  {
    label: 'Opening hours',
    value: 'Mon–Fri: 7:00 AM – 7:00 PM\nSat: 8:30 AM – 3:00 PM\nSun: closed',
    href: undefined,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <main className="overflow-x-clip bg-mist">
      <PageHeader intro="Contact us" title="Let’s talk about your site">
        <p>
          Ask for a survey quote, book a structural consultation or talk
          through a project. We reply within one business day.
        </p>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-14">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="rounded-xl bg-white p-6 ring-1 ring-line sm:p-9">
              <h2 className="font-display text-2xl font-extrabold text-ink">
                Tell us about your project
              </h2>
              <p className="mt-2 text-slate">
                The more you share about the location, size and timing, the
                faster we can quote.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>

          {/* Office details */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-extrabold text-ink">Visit or call</h2>

            <ul className="mt-6 space-y-5">
              {details.map((item) => {
                const content = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue text-white">
                      {item.icon}
                    </span>
                    <span>
                      <span className="block text-sm text-slate">{item.label}</span>
                      <span className="mt-0.5 block whitespace-pre-line font-semibold text-ink group-hover:text-blue">
                        {item.value}
                      </span>
                    </span>
                  </>
                );
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="group flex items-start gap-4"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-start gap-4">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#1ebe5b]"
            >
              Chat with us on WhatsApp
            </a>

            <div className="mt-8">
              <ContactMap />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
