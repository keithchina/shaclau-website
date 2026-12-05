import Link from 'next/link';

type Department = {
  id: string;
  head: string;
  title: string;
  team: string;
  responsibilities: string;
  outputs: string[];
};

const departments: Department[] = [
  {
    id: 'surveying',
    head: 'Head of Surveying & Cadastral Practice',
    title: 'Licensed Land Surveyor',
    team: 'Senior Surveyors, Field Crew Leads & GNSS Technicians',
    responsibilities:
      'Directs high-precision boundary mapping, RTK topographic surveys, and alignment profiles for infrastructure projects across Kenya.',
    outputs: ['Cadastral Maps', 'RTK Topo Data', 'Chainage Profiles', 'Cut-and-Fill Models'],
  },
  {
    id: 'gis',
    head: 'Head of GIS & Spatial Intelligence',
    title: 'Geospatial Data Specialist',
    team: 'GIS Analysts, Remote Sensing Experts & Web Developers',
    responsibilities:
      'Oversees spatial database architecture, network analysis, terrain modeling, and WebGIS decision-support mapping portals.',
    outputs: ['Spatial Databases', 'Elevation Models (DEM)', 'Network Models', 'WebGIS Dashboards'],
  },
  {
    id: 'structural',
    head: 'Head of Structural Engineering',
    title: 'Consulting Structural Engineer',
    team: 'Structural Design Engineers & Site Inspection Technicians',
    responsibilities:
      'Manages building structural audits, reinforced concrete/steel design, foundation stability analysis, and construction supervision.',
    outputs: ['Structural Audits', 'Reinforced Concrete Design', 'Site Inspection Reports', 'Foundation Specs'],
  },
  {
    id: 'town-planning',
    head: 'Head of Town Planning & Land Advisory',
    title: 'Physical & Regional Planner',
    team: 'Urban Planners, Land Officers & Zoning Compliance Specialists',
    responsibilities:
      'Guides landowners and developers through subdivision master plans, title processing workflows, and land-use approvals.',
    outputs: ['Subdivision Plans', 'Change of User', 'Zoning Reports', 'Title Processing'],
  },
];

export default function OrgChart() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
            How we are organised
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate">
            Four technical divisions work under one management team, so every
            cadastral survey, structural design and spatial dataset meets the
            same professional standard.
          </p>
        </div>

        {/* Hierarchy tree */}
        <div className="mt-14 flex flex-col items-center">
          <TierNode label="Board of Directors" subtext="Strategic oversight and corporate governance" tone="ink" />
          <Connector />
          <TierNode label="Managing Director / CEO" subtext="Executive management and technical direction" tone="blue" />
          <Connector />

          <div className="relative w-full">
            {/* Horizontal line joining the four divisions (desktop) */}
            <div
              className="pointer-events-none absolute top-0 left-[12.5%] right-[12.5%] hidden h-0.5 bg-blue/25 lg:block"
              aria-hidden="true"
            />
          <ul className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {departments.map((dept) => (
              <li key={dept.id} className="flex flex-col">
                <div className="mx-auto hidden h-8 w-0.5 bg-blue/25 lg:block" aria-hidden="true" />

                <div className="flex h-full flex-col rounded-xl bg-white p-6 ring-1 ring-line">
                  <h3 className="font-display text-lg font-bold leading-snug text-ink">{dept.head}</h3>
                  <p className="mt-1 text-sm font-semibold text-blue">{dept.title}</p>

                  <p className="mt-4 text-sm leading-relaxed text-slate">{dept.responsibilities}</p>

                  <dl className="mt-5 space-y-4 border-t border-line pt-5 text-sm">
                    <div>
                      <dt className="text-slate">Team</dt>
                      <dd className="mt-0.5 font-medium text-ink">{dept.team}</dd>
                    </div>
                    <div>
                      <dt className="text-slate">Key deliverables</dt>
                      <dd className="mt-2 flex flex-wrap gap-1.5">
                        {dept.outputs.map((item) => (
                          <span key={item} className="rounded-full bg-mist px-2.5 py-1 text-xs font-medium text-ink">
                            {item}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-5 rounded-xl bg-ink p-7 text-white md:flex-row md:items-center">
          <div>
            <h3 className="font-display text-lg font-bold">Quality assurance across all four divisions</h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-white/75">
              Every division works from one shared coordinate database, so
              structural designs and planning layouts match the field-verified
              cadastral boundaries.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-md bg-beacon px-5 py-3 text-center text-sm font-semibold text-ink transition-colors hover:bg-beacon-dark"
          >
            Consult our team
          </Link>
        </div>
      </div>
    </section>
  );
}

function TierNode({ label, subtext, tone }: { label: string; subtext: string; tone: 'ink' | 'blue' }) {
  return (
    <div
      className={`w-full max-w-md rounded-xl px-8 py-4 text-center text-white ${
        tone === 'ink' ? 'bg-ink' : 'bg-blue'
      }`}
    >
      <p className="font-display text-lg font-bold leading-tight">{label}</p>
      <p className="mt-1 text-sm text-white/75">{subtext}</p>
    </div>
  );
}

function Connector() {
  return <div className="h-8 w-0.5 bg-blue/25" aria-hidden="true" />;
}
