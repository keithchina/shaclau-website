import Image from 'next/image';

type TeamMember = {
  name: string;
  title: string;
  image?: string;
  portfolio?: string;
};

const team: TeamMember[] = [
  { name: 'Clause Jesijeri', title: 'Head of GIS & Spatial Intelligence', image: '/images/team/clause.jpeg' },
  { name: 'Daniel Wabwire', title: 'Head of Town Planning & Advisory', image: '/images/team/daniel.jpeg' },
  { name: 'Collins Simiyu', title: 'Head of Structural Engineering' },
  { name: 'Vellah Shazima', title: 'Project Manager', image: '/images/team/Shazima.jpeg' },
  { name: 'Brian Lihanda', title: 'Surveyor', image: '/images/team/brian.jpeg' },
  //{ name: 'David Emuria', title: 'Surveyor', image: '/images/team/david.jpeg' },
  { name: 'Derrick Adika', title: 'Surveyor', image: '/images/team/derro.jpeg' },
  { name: 'Diophilas Wafula', title: 'Surveyor', image: '/images/team/wafula.jpeg' },
  { name: 'Edmond Barasa', title: 'Surveyor', image: '/images/team/Edmond.jpeg' },
  { name: 'Faith Iminza', title: 'Geospatial Analyst', image: '/images/team/faith.jpeg' },
  { name: 'Herbert Wafula', title: 'Surveyor', image: '/images/team/herbert.jpeg' },
  { name: 'Humphery Kiliswa', title: 'Surveyor', image: '/images/team/hump.jpeg' },
  { name: 'Janipher Shango', title: 'Geospatial Analyst', image: '/images/team/shango.jpeg' },
  {
    name: 'Keith China',
    title: 'Geospatial Analyst',
    image: '/images/team/keith.png',
    portfolio: 'https://china-keith-portfolio-j2gj.vercel.app/'
  },
  { name: 'Lydia Logit', title: 'Secretary', image: '/images/team/Lydia.jpeg' },
  { name: 'Newton Saisi', title: 'Surveyor', image: '/images/team/newton.jpeg' },
  { name: 'Pamela Atieno', title: 'Surveyor', image: '/images/team/pamela.jpeg' },
  //{ name: 'Robert Wanyonyi', title: 'Surveyor', image: '/images/team/gen.jpeg' },
  { name: 'Sharlin Mmboga', title: 'Surveyor', image: '/images/team/sharlin.jpeg' },
];

export default function TeamGallery() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
            The people behind the work
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate">
            Surveyors, geospatial analysts, engineers and planners, most of
            them out in the field on any given day.
          </p>
        </div>

        {/* Flex + justify-center so an incomplete last row is centred */}
        <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-10">
          {team.map((member) => (
            <li
              key={member.name}
              className="group w-[calc(50%_-_12px)] text-center sm:w-[calc(33.333%_-_16px)] lg:w-[calc(25%_-_18px)]"
            >
              <div className="relative mx-auto aspect-square w-full max-w-[168px] overflow-hidden rounded-full bg-mist ring-4 ring-mist">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    sizes="168px"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-blue">
                    <span className="font-display text-4xl font-extrabold text-white">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              <p className="font-display mt-4 font-bold text-ink">
                {member.portfolio ? (
                  <a
                    href={member.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-beacon decoration-2 underline-offset-4 hover:text-blue"
                  >
                    {member.name}
                  </a>
                ) : (
                  member.name
                )}
              </p>
              <p className="mt-1 text-sm text-slate">{member.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
