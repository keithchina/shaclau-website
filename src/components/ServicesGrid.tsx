import Image from 'next/image';
import Link from 'next/link';

type Service = {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
};

const services: Service[] = [
  {
    title: 'Land & topographical surveying',
    description:
      'Cadastral mapping, RTK topographical surveys, boundary verification and cut-and-fill analysis.',
    href: '/services#surveying',
    linkLabel: 'Surveying services',
    image: '/images/projects/setting-out/02.jpg',
    imageAlt: 'Survey team setting out a site with GNSS equipment',
  },
  {
    title: 'GIS & spatial analytics',
    description:
      'Spatial network analysis, terrain modelling and custom WebGIS mapping tools.',
    href: '/services#gis',
    linkLabel: 'GIS services',
    image: '/images/projects/topographical-bomet/02.jpg',
    imageAlt: 'Surveyors reviewing field data on a GNSS controller',
  },
  {
    title: 'Structural engineering',
    description:
      'Structural integrity audits, reinforced concrete and steel design, and site supervision.',
    href: '/services#structural',
    linkLabel: 'Structural services',
    image: '/images/projects/affordable-housing/01.jpg',
    imageAlt: 'Engineers supervising groundworks at the Suam affordable housing site',
  },
  {
    title: 'Land administration & advisory',
    description:
      'Subdivisions, title processing assistance, change of use and land use compliance.',
    href: '/services#advisory',
    linkLabel: 'Advisory services',
    image: '/images/projects/change-of-use/01.jpg',
    imageAlt: 'Surveyors on a parcel during a change-of-use survey',
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
            What we do
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-slate">
            One team from the first beacon to the final structure: we survey
            the land, map it, engineer what goes on it and handle the
            paperwork with the authorities.
          </p>
          <Link
            href="/services"
            className="mt-6 inline-block font-semibold text-blue underline decoration-beacon decoration-2 underline-offset-4 hover:text-ink"
          >
            See all services
          </Link>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {services.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="group grid grid-cols-[96px_1fr] items-start gap-5 py-7 sm:grid-cols-[150px_1fr] sm:gap-7"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="150px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-ink group-hover:text-blue">
                    {s.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate">{s.description}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-blue">
                    {s.linkLabel}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
