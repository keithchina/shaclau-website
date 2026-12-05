import type { Metadata } from 'next';
import OrgChart from '@/components/OrgChart';
import TeamGallery from '@/components/TeamGallery';
import PageHeader from '@/components/PageHeader';
import EquipmentShowcase from '@/components/EquipmentShowcase';
import QuoteCTA from '@/components/QuoteCTA';

export const metadata: Metadata = {
  title: 'About us',
  description:
    'Meet the Shaclau team: registered land surveyors, geospatial analysts, structural engineers and planners based at Ambwere Plaza, Kitale.',
  alternates: { canonical: '/about' },
};

const principles = [
  {
    title: 'Survey-grade accuracy',
    text: 'Hi-Target RTK GNSS receivers, total stations and UAV photogrammetry capture ground reality with precise coordinates.',
  },
  {
    title: 'One team across disciplines',
    text: 'GIS mapping feeds straight into our structural engineering work, so utility and terrain models inform every design decision.',
  },
  {
    title: 'Statutory compliance',
    text: 'Our work follows national land regulations, physical planning frameworks, title processing requirements and structural safety codes.',
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-x-clip">
      <PageHeader
        intro="About us"
        title="Surveyors, planners and engineers under one roof"
        image={{
          src: '/images/projects/setting-out/03.jpg',
          alt: 'The Shaclau field team in hi-vis vests with GNSS equipment on site',
        }}
      >
        <p>
          Shaclau Enterprise Ltd brings together registered land surveyors,
          geospatial analysts, structural engineers and physical planners. We
          turn complex spatial and structural challenges into clear, legally
          sound outcomes.
        </p>
      </PageHeader>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <h2 className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
                Precision grounded in field data and engineering integrity
              </h2>
              <p className="mt-4 text-slate">Headquartered at Ambwere Plaza, Kitale</p>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-slate">
              <p>
                We were founded to close the gap between field measurement,
                spatial analysis and construction. Working across Trans-Nzoia,
                the North Rift, Western Kenya and nationwide, every survey, model
                and structural plan we produce draws on one shared dataset, which
                removes costly discrepancies between planning and building.
              </p>
              <p>
                Whether we are establishing cadastral boundaries, designing
                reinforced concrete structures, modelling pipeline alignments or
                guiding a complex subdivision, our results hold up to legal
                scrutiny, structural audits and time.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
            {principles.map((p) => (
              <div key={p.title} className="border-t-[3px] border-beacon pt-6">
                <h3 className="font-display text-xl font-bold text-ink">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrgChart />
      <TeamGallery />
      <EquipmentShowcase />
      <QuoteCTA
        title="Ready to talk about your project?"
        text="Visit our office at Ambwere Plaza, Kitale, or send us the details online and we’ll arrange a consultation with the right members of our team."
      />
    </main>
  );
}
