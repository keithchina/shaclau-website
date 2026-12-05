type Testimonial = {
  quote: string;
  author: string;
  role: string;
  organization?: string;
  location: string;
  projectType: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      'Shaclau Enterprise delivered exceptionally precise boundary set-outs and mutation plans for our housing development. Their RTK GNSS team ensured zero spatial disputes prior to site construction.',
    author: 'Eng. Peter Wafula',
    role: 'Project Lead',
    organization: 'Maili Tatu Housing Project',
    location: 'Trans-Nzoia County',
    projectType: 'Cadastral & Site Set-Out',
  },
  {
    quote:
      'Their topographical survey and pipeline corridor mapping were essential for our water network design. The CAD profile drawings met all county technical criteria on the first submission.',
    author: 'Francis Ochieng',
    role: 'Civil Infrastructure Supervisor',
    location: 'Cherangani, Kenya',
    projectType: 'Topographical & GIS Mapping',
  },
  {
    quote:
      'Guiding our commercial parcel through Land Control Board consents and statutory change-of-use approvals can be complex. Shaclau handled government agency liaison seamlessly from start to finish.',
    author: 'Mary Wanjala',
    role: 'Private Developer',
    location: 'Suam, Trans-Nzoia',
    projectType: 'Land Advisory & Planning',
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
            What our clients say
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate">
            Government bodies, private landowners and civil engineers rely on
            us for accurate work that passes statutory review.
          </p>
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {testimonials.map((item) => (
            <figure key={item.author} className="flex flex-col border-t-[3px] border-beacon pt-6">
              <p className="text-sm font-semibold text-blue">{item.projectType}</p>
              <blockquote className="mt-4 flex-1 text-[17px] leading-relaxed text-ink">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6">
                <p className="font-display font-bold text-ink">{item.author}</p>
                <p className="mt-0.5 text-sm text-slate">
                  {item.role}
                  {item.organization ? `, ${item.organization}` : ''}
                </p>
                <p className="mt-0.5 text-sm text-slate">{item.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
