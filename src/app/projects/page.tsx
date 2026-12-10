'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '@/components/PageHeader';
import QuoteCTA from '@/components/QuoteCTA';
import PhotoViewer from '@/components/PhotoViewer';

type Category =
  | 'Surveying'
  | 'Survey & GIS'
  | 'Structural'
  | 'Land Advisory'
  | 'Surveying and Structural Engineering'
  | 'Surveying and Layout Design';

type Project = {
  id: string;
  title: string;
  location: string;
  category: Category;
  client: string;
  timeframe: string;
  challenge: string;
  approach: string;
  outcome: string;
  images: string[];
};

const projects: Project[] = [
  {
    id: 'iten-cc-office',
    title: "Topographical Survey, County Commissioner's Office",
    location: 'Iten, Elgeyo Marakwet County',
    category: 'Survey & GIS',
    client: 'Building contractor',
    timeframe: 'Done',
    challenge:
      'A building contractor needed the existing ground levels, buildings and services across the county and government offices compound in Iten captured accurately before planning and designing the proposed works.',
    approach:
      'We set up an RTK GNSS base on the established survey control and picked 456 points in one day: buildings, fences, roads, drains, the overhead power line, the water pipeline and a grid of ground levels. The data was processed in AutoCAD Civil 3D into a terrain model with 0.5 m and 1.0 m contours, and five temporary benchmarks were monumented in concrete for construction control.',
    outcome:
      'A 1:500 topographic map of the 1.05 ha compound in DWG and PDF, with a coordinate listing, benchmark schedule and survey report, and the existing services flagged for the design team.',
    images: [
      '/images/projects/iten-cc-office/01.jpg',
      '/images/projects/iten-cc-office/02.jpg',
      '/images/projects/iten-cc-office/03.jpg',
      '/images/projects/iten-cc-office/04.jpg',
    ],
  },
  {
    id: 'kerio-valley-dcc',
    title: 'Topographical Survey, DCC Office Blocks',
    location: 'Kerio Valley, Elgeyo Marakwet County',
    category: 'Survey & GIS',
    client: 'Building contractor',
    timeframe: 'Done',
    challenge:
      'A contractor preparing to build on a plot within the DCC offices compound in Kerio Valley needed the ground levels, existing structures and benchmarks established before design and construction.',
    approach:
      'Working from the established survey control with Hi-Target RTK GNSS, our team picked 263 points across the plot and its surroundings, generated a terrain model and contours in AutoCAD Civil 3D, and monumented three temporary benchmarks at the plot corners.',
    outcome:
      'A 1:500 topographic map and survey report showing a fall of about 6.4 m across the plot (a 9 to 10% gradient), with advice on cut-and-fill or stepped foundations and on draining surface water away from the existing office blocks.',
    images: [
      '/images/projects/kerio-valley/01.jpg',
      '/images/projects/kerio-valley/02.jpg',
      '/images/projects/kerio-valley/03.jpg',
      '/images/projects/kerio-valley/04.jpg',
    ],
  },
  {
    id: 'kapenguria-road-reserve',
    title: 'Topographical Survey & Road Reserve Check',
    location: 'Keringet, Kapenguria, West Pokot County',
    category: 'Survey & GIS',
    client: 'Private Client',
    timeframe: 'Done',
    challenge:
      'A landowner applying for a change of use needed a topographical survey of a 1.13 ha plot, and confirmation that the plot did not encroach on the adjoining KeNHA road reserve.',
    approach:
      'We picked 485 points with RTK GNSS, including all seven boundary beacons, the road edges and the KeNHA road reserve marks. The surveyed boundary was then checked two independent ways: against the georeferenced Registry Index Map and against the reserve line set out from the KeNHA marks. Two temporary benchmarks were monumented in concrete.',
    outcome:
      'Both checks confirmed the plot does not encroach on the road reserve. The client received a topographic map, a boundary beacon schedule, a road reserve analysis sheet and a survey report to support the change of use application.',
    images: [
      '/images/projects/kapenguria/03.jpg',
      '/images/projects/kapenguria/01.jpg',
      '/images/projects/kapenguria/02.jpg',
      '/images/projects/kapenguria/04.jpg',
    ],
  },
  {
    id: 'maili-tatu-ahp',
    title: 'Maili Tatu Affordable Housing Programme (AHP)',
    location: 'Maili Tatu, Suam, Trans-Nzoia County',
    category: 'Surveying and Structural Engineering',
    client: 'National Government, Ministry of Lands, Public Works, Housing and Urban Development',
    timeframe: 'Ongoing',
    challenge:
      'Under Kenya’s Affordable Housing Programme (Boma Yangu), the State Department for Housing and Urban Development needed the Suam Border Post site accurately set out on the ground before construction of new housing and related social and physical infrastructure could begin.',
    approach:
      'Our survey team carried out full site set-out using RTK GNSS positioning placing beacons at boundary corners and building lines, and verifying cut-slope levels with a total station and leveling staff — directly from the architect’s design, so the construction crew could break ground with a reliable reference grid.',
    outcome:
      'Accurate plot and building layouts set out on-site under Contract No. MLPWHUD/SDHUD/AHP/580/2024-2025, allowing phased construction to proceed without costly re-measurement or boundary disputes.',
    images: [
      '/images/projects/affordable-housing/01.jpeg',
      '/images/projects/affordable-housing/02.jpg',
      '/images/projects/affordable-housing/03.jpg',
      '/images/projects/affordable-housing/04.jpg',
    ],
  },
  {
    id: 'cherangani-water',
    title: 'Cherangani Water Supply Layout',
    location: 'Cherangani, Trans-Nzoia County',
    category: 'Surveying and Layout Design',
    client: 'Government Client',
    timeframe: 'Done',
    challenge:
      'The County Government needed a redesigned water supply layout connecting the Cherangani source to community storage tanks, replacing an outdated network with a properly surveyed and engineered route.',
    approach:
      'We surveyed and mapped the full pipeline corridor from the river source through to storage via the Police Station and Old Tank tie-in points through to Makutano Tank verifying ground levels and gradients along the route, then produced complete CAD layout and pipe profile drawings ready for construction tender.',
    outcome:
      'A fully surveyed and engineered 2.24 km pipeline route (source to tank), with construction-ready layout and profile drawings approved by the County Director for Water Services.',
    images: [
      '/images/projects/water-project/05.jpeg',
      '/images/projects/water-project/02.jpg',
      '/images/projects/water-project/03.jpeg',
      '/images/projects/water-project/06.png',
    ],
  },
  {
    id: 'change-of-use',
    title: 'Change of Use Suam Modern Market',
    location: 'Suam Modern Market, Trans-Nzoia County',
    category: 'Land Advisory',
    client: 'Private Client',
    timeframe: 'Done',
    challenge:
      'A private landowner needed a parcel’s official land use reclassified in order to proceed with new development plans for the site.',
    approach:
      'We carried out site verification and boundary confirmation using RTK GNSS, secured Land Control Board consent, and liaised directly with the county planning office to guide the application through the statutory change-of-use approval process on the client’s behalf.',
    outcome:
      'Cleared the path for the client’s new development by securing the land use reclassification required to proceed.',
    images: [
      '/images/projects/change-of-use/01.jpg',
      '/images/projects/change-of-use/02.jpg',
      '/images/projects/change-of-use/03.jpg',
      '/images/projects/change-of-use/04.jpg',
    ],
  },
  {
    id: 'topographical-bomet',
    title: 'Topographical Survey & Analysis',
    location: 'DCC office, Bomet',
    category: 'Survey & GIS',
    client: 'Private Client',
    timeframe: '',
    challenge:
      'Detailed ground data was needed for the site before any engineering design work could begin the client had no reliable topographic record of the land.',
    approach:
      'Our survey team carried out an RTK topographic survey capturing ground levels, contours, and site features including boreholes, tree cover, and existing structures — then processed the data into a full contour map and CAD basemap.',
    outcome:
      'Delivered a titled topographic map at 1:2,500 scale, giving the client’s design team a reliable ground-truth basis for further planning.',
    images: [
      '/images/projects/topographical-bomet/01.jpg',
      '/images/projects/topographical-bomet/02.jpg',
      '/images/projects/topographical-bomet/03.jpg',
      '/images/projects/topographical-bomet/04.jpeg',
    ],
  },
  {
    id: 'setting-out-turkana',
    title: 'Setting Out',
    location: 'Turkana',
    category: 'Survey & GIS',
    client: 'Private Client',
    timeframe: '',
    challenge:
      'A construction project in Turkana required precise staking out of the architectural design on site before building work could begin.',
    approach:
      'Working alongside partner firm Fortune One Solutions Ltd, our survey team used RTK GNSS to stake out the architectural design directly on the ground, translating design drawings into physical reference points for the construction crew.',
    outcome:
      'A fully staked-out site, giving the construction team accurate physical reference points matching the architectural design.',
    images: [
      '/images/projects/setting-out/01.jpg',
      '/images/projects/setting-out/02.jpg',
      '/images/projects/setting-out/03.jpg',
      '/images/projects/setting-out/09.jpg',
    ],
  },
  {
    id: 'leveling-milele',
    title: 'Leveling',
    location: 'Milele International School, Trans-Nzoia',
    category: 'Survey & GIS',
    client: 'Private Client',
    timeframe: '',
    challenge:
      'Milele International School needed ground levels checked and analyzed across the site to ensure proper grading, surface flatness, and drainage for their new football, basketball, and volleyball pitches before construction could proceed.',
    approach:
      'Our team carried out a detailed leveling survey using RTK GNSS, verifying ground levels during active excavation and grading, and checking surface slopes and compaction as the pitches were rolled and prepared for construction.',
    outcome:
      'Verified, accurate level data delivered throughout construction, giving the site team confidence in pitch grading, surface slopes, and compaction across the football, basketball, and volleyball courts as work progressed.',
    images: [
      '/images/projects/level-survey/01.jpg',
      '/images/projects/level-survey/02.jpg',
      '/images/projects/level-survey/03.jpg',
      '/images/projects/level-survey/07.jpg',
    ],
  },
];

// Filter tabs are built from the categories your projects actually use,
// so a tab never appears empty. Add a project in a new category and its tab shows up automatically.
const categories: ('All' | Category)[] = [
  'All',
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | Category>('All');
  // Which photo is open in the full-screen viewer (null = closed)
  const [viewer, setViewer] = useState<{ projectId: string; index: number } | null>(null);
  const viewerProject = viewer ? projects.find((p) => p.id === viewer.projectId) : undefined;

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    // overflow-x-clip (not overflow-hidden) so position: sticky keeps working inside <main>
    <main className="overflow-x-clip bg-white">
      <PageHeader intro="Our work" title="Projects">
        <p>
          A selection of surveying, GIS, structural and land advisory work
          delivered for government and private clients across Kenya.
        </p>
      </PageHeader>

      {/* Filter bar — sticks just below the 61px navbar */}
      <div className="sticky top-[61px] z-40 border-b border-line bg-white/95 backdrop-blur-md">
        <div
          className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-6 py-4"
          role="group"
          aria-label="Filter projects by type"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={isActive}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-blue text-white' : 'bg-mist text-ink hover:bg-line'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="divide-y divide-line"
          >
            {filtered.map((project) => (
              <article
                key={project.id}
                id={project.id}
                className="grid scroll-mt-32 grid-cols-1 gap-10 py-14 first:pt-0 last:pb-0 lg:grid-cols-2 lg:gap-14"
              >
                {/* Photos */}
                <div className="grid grid-cols-1 gap-3 self-start sm:grid-cols-2">
                  {project.images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setViewer({ projectId: project.id, index: i })}
                      aria-label={`Enlarge photo ${i + 1} of ${project.title}`}
                      className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-mist ${
                        project.images.length === 1 ? 'aspect-[4/3] sm:col-span-2' : 'aspect-square'
                      } ${
                        project.images.length % 2 === 1 && i === 0 ? 'aspect-[16/9] sm:col-span-2' : ''
                      }`}
                    >
                      <Image
                        src={src}
                        alt={`${project.title}, photo ${i + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                        sizes="(max-width: 1024px) 100vw, 560px"
                      />
                      <span className="absolute right-2 bottom-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
                        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2.25">
                          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>
                  ))}
                </div>

                {/* Details */}
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm font-semibold text-blue">{project.category}</span>
                    {project.timeframe && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          project.timeframe.toLowerCase() === 'ongoing'
                            ? 'bg-beacon/20 text-ink'
                            : 'bg-mist text-slate'
                        }`}
                      >
                        {project.timeframe === 'Done' ? 'Completed' : project.timeframe}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display mt-2 text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-slate">{project.location}</p>
                  <p className="text-sm text-slate">Client: {project.client}</p>

                  <div className="mt-8 space-y-6">
                    <div>
                      <h3 className="font-display font-bold text-ink">The challenge</h3>
                      <p className="mt-1.5 leading-relaxed text-slate">{project.challenge}</p>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-ink">Our approach</h3>
                      <p className="mt-1.5 leading-relaxed text-slate">{project.approach}</p>
                    </div>
                    <div className="rounded-lg border-l-4 border-beacon bg-mist p-5">
                      <h3 className="font-display font-bold text-ink">The outcome</h3>
                      <p className="mt-1.5 leading-relaxed text-ink">{project.outcome}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-slate">
            No projects in this category yet. Choose &ldquo;All&rdquo; to see every project.
          </p>
        )}
      </section>

      {viewer && viewerProject && (
        <PhotoViewer
          title={viewerProject.title}
          images={viewerProject.images}
          index={viewer.index}
          onChange={(index) => setViewer({ projectId: viewerProject.id, index })}
          onClose={() => setViewer(null)}
        />
      )}

      <QuoteCTA
        title="Have a project in mind?"
        text="Tell us about it and we’ll explain how we can help, from a single boundary survey to a full multi-discipline project."
      />
    </main>
  );
}
