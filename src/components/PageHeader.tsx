import Image from 'next/image';
import type { ReactNode } from 'react';

type PageHeaderProps = {
  /** Short orientation line above the title, e.g. where this page sits */
  intro?: string;
  title: string;
  children?: ReactNode;
  image?: { src: string; alt: string };
};

/** Shared header for inner pages: same ink background and contour lines as the homepage hero. */
export default function PageHeader({ intro, title, children, image }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <ContourPattern />
      <div
        className={`relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 sm:py-20 ${
          image ? 'lg:grid-cols-[1.15fr_0.85fr] lg:gap-14' : ''
        }`}
      >
        <div className="max-w-2xl">
          {intro && <p className="text-sm font-medium text-beacon">{intro}</p>}
          <h1 className="font-display mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl">
            {title}
          </h1>
          {children && (
            <div className="mt-6 text-lg leading-relaxed text-white/80">{children}</div>
          )}
        </div>

        {image && (
          <div className="group relative hidden aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-white/15 lg:block">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="460px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export function ContourPattern() {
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
