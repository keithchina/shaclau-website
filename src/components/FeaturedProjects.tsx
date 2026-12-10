import Image from 'next/image';
import Link from 'next/link';

type Featured = {
  id: string;
  title: string;
  location: string;
  kind: string;
  summary: string;
  image: string;
  imageAlt: string;
};

// Highlights from the Projects page — keep in step with src/app/projects/page.tsx
const featured: Featured[] = [
  {
    id: 'maili-tatu-ahp',
    title: 'Maili Tatu Affordable Housing',
    location: 'Maili Tatu, Trans-Nzoia',
    kind: 'Site set-out and structural engineering',
    summary:
      'Full RTK GNSS set-out of plots and building lines for the national Affordable Housing Programme, so construction could start without re-measurement.',
    image: '/images/projects/affordable-housing/01.jpeg',
    imageAlt: 'Aerial view of the Maili Tatu Affordable Housing Programme blocks under construction',
  },
  {
    id: 'cherangani-water',
    title: 'Cherangani Water Supply Layout',
    location: 'Cherangani, Trans-Nzoia',
    kind: 'Pipeline survey and layout design',
    summary:
      'A 2.24 km pipeline route surveyed from source to tank, with construction-ready layout and profile drawings approved by the county.',
    image: '/images/projects/water-project/01.jpg',
    imageAlt: 'Project team at the Cherangani water source with the existing pipeline',
  },
  {
    id: 'kerio-valley-dcc',
    title: 'DCC Office Blocks, Kerio Valley',
    location: 'Kerio Valley, Elgeyo Marakwet',
    kind: 'Topographical survey',
    summary:
      'A 1:500 topographic survey with concrete benchmarks, flagging a 6.4 m fall across the plot so the design could plan for it from the start.',
    image: '/images/projects/kerio-valley/01.jpg',
    imageAlt: 'Hi-Target RTK GNSS base station set up on the Kerio Valley site',
  },
];

export default function FeaturedProjects() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Recent projects
          </h2>
          <Link
            href="/projects"
            className="font-semibold text-blue underline decoration-beacon decoration-2 underline-offset-4 hover:text-ink"
          >
            View all projects
          </Link>
        </div>

        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {featured.map((p) => (
            <li key={p.id}>
              <Link href={`/projects#${p.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-mist">
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    sizes="(min-width: 768px) 360px, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                </div>
                <p className="mt-5 text-sm font-semibold text-blue">{p.kind}</p>
                <h3 className="font-display mt-1 text-xl font-bold text-ink group-hover:text-blue">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-slate">{p.location}</p>
                <p className="mt-3 leading-relaxed text-slate">{p.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
