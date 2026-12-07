import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import QuoteCTA from '@/components/QuoteCTA';
import SubdivisionCalculator from '@/components/SubdivisionCalculator';

export const metadata: Metadata = {
  title: 'Land Surveying, GIS & Structural Engineering Services',
  description:
    'Cadastral and topographical surveys, subdivisions, GIS mapping, structural design and audits, and physical planning services across Kenya.',
  alternates: { canonical: '/services' },
};

type Service = {
  id: string;
  title: string;
  tag: string;
  summary: string;
  body: string;
  included: string[];
};

const services: Service[] = [
  {
    id: 'surveying',
    title: 'Land & Topographical Surveying',
    tag: 'Surveying',
    summary: 'Accurate boundaries and terrain data, captured in the field and delivered survey-grade.',
    body: 'We carry out cadastral mapping, RTK topographic surveys, and boundary verification for landowners, developers, and county governments across Kenya. Every survey is grounded in GPS/UTM coordinates captured with Hi-Target RTK GNSS receivers and cross-checked against existing title records, so the result holds up in registration, subdivision, or dispute resolution.',
    included: [
      'Land Subdivision and mutation surveys',
      'Boundary surveys and beacon placement',
      'Cadastral and boundary verification surveys',
      'Land Combination (Amalgamation) surveys',
      'Title deed processing and survey support',
      'Lease extension and renewal surveys',
      'Sectional Property Survey',
      'RTK topographic and site surveys, contour mapping',
      'GPS surveys and mapping',
      'Survey and demarcation of plots',
    ],
  },
  {
    id: 'gis',
    title: 'Geographic Information Systems (GIS)',
    tag: 'GIS Services',
    summary: 'Spatial data turned into maps and models that inform real decisions.',
    body: 'We build custom spatial databases and analysis for transport planning, utility mapping, and terrain modeling — from raw survey and satellite data through to finished cartographic layouts and interactive WebGIS tools. Deliverables range from a single A0 map layout to a full digital elevation model of a project area.',
    included: [
      'GIS Mapping',
      'Geodatabase creation and management',
      'Data Digitization and georeferencing',
      'Spatial network analysis and transport planning support',
      'Remote sensing and image processing',
      'Digital elevation modeling (DEM) and Visualization',
      'GNSS & GPS data integration for accurate geospatial analysis',
      'Land Information System (LIS) development and implementation',
      'GIS Consultancy and Advisory services for government and private sector',
      'Custom cartographic layout production (A1/A0 print-ready maps)',
      'Interactive WebGIS for internal or public-facing use',
    ],
  },
  {
    id: 'structural',
    title: 'Structural Engineering',
    tag: 'Structural Engineering',
    summary: 'Structural audits and design grounded in site-verified data.',
    body: 'We assess the structural integrity of existing buildings and design reinforced concrete and steel structures for new ones, with site supervision through construction. Our structural work is tied directly to our survey and GIS capability — meaning pipeline and utility mapping data feeds straight into design decisions, rather than being sourced separately.',
    included: [
      'Leveling Works for Roads, Trenches and Drainages',
      'Topographical Surveying for Structural Design',
      'Site Plan and Landscape Design',
      'Setting Out for Bridges, Buildings, Culverts and Roads',
      'Structural integrity audits for existing buildings',
      'Reinforced concrete and steel structural design',
      'Site supervision through construction',
      'Pipeline profile and utility mapping for infrastructure projects',
    ],
  },
  {
    id: 'advisory',
    title: 'Physical Planning Services',
    tag: 'Land Advisory',
    summary: 'Guidance through subdivision, title, and land-use compliance.',
    body: 'Subdividing, developing, or formalizing land in Kenya involves survey work, paperwork, and planning approval in roughly equal measure. We advise landowners and developers through all three — from initial subdivision planning through title processing support and physical land-use compliance — so the legal and spatial sides of a project stay aligned.',
    included: [
      'Spatial and Land Use Planning',
      'Development Control and Compliance Review',
      'Zoning Regulations and Land Use Assessment',
      'Environmental and GIS Integration',
      'Advisory and Compliance audits',
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-x-clip">
      <PageHeader
        intro="Our services"
        title="Four disciplines, one dataset"
        image={{
          src: '/images/projects/level-survey/02.jpg',
          alt: 'Leveling survey during excavation works at Milele International School',
        }}
      >
        <p>
          Every survey, model and design we produce for a project draws on the
          same spatial data, so nothing gets re-measured or re-mapped between
          stages.
        </p>
      </PageHeader>

      {/* Jump links to each service */}
      <nav aria-label="Services on this page" className="border-b border-line bg-white">
        <ul className="mx-auto flex max-w-6xl gap-x-8 gap-y-2 overflow-x-auto px-6 py-4 text-[15px] font-medium whitespace-nowrap">
          {services.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-slate hover:text-blue">
                {s.tag}
              </a>
            </li>
          ))}
          <li>
            <a href="#subdivision-costs" className="font-semibold text-blue hover:text-ink">
              Subdivision costs
            </a>
          </li>
        </ul>
      </nav>

      {services.map((service, i) => (
        <section
          key={service.id}
          id={service.id}
          className={`scroll-mt-16 py-20 lg:py-24 ${i % 2 === 0 ? 'bg-white' : 'bg-mist'}`}
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="font-display text-3xl font-extrabold leading-tight text-ink">
                {service.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-blue">{service.summary}</p>
            </div>

            <div>
              <p className="text-lg leading-relaxed text-slate">{service.body}</p>

              <h3 className="font-display mt-10 text-lg font-bold text-ink">What&rsquo;s included</h3>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink">
                    <svg
                      viewBox="0 0 20 20"
                      className="mt-0.5 h-5 w-5 shrink-0 text-beacon-dark"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.25"
                      aria-hidden="true"
                    >
                      <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <SubdivisionCalculator />

      <QuoteCTA
        title="Not sure which service you need?"
        text="Tell us what you’re working on and we’ll point you to the right team, or combine disciplines if the project needs more than one."
      />
    </main>
  );
}
