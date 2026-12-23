import { existsSync } from 'node:fs';
import { join } from 'node:path';

const VIDEO = '/videos/office-tour.mp4';
const POSTER = '/videos/office-tour.jpg';
const inPublic = (path: string) => existsSync(join(process.cwd(), 'public', path));

/**
 * The 3D office video. Nothing downloads until the visitor presses play.
 * The section stays hidden until public/videos/office-tour.mp4 exists.
 */
export default function OfficeVideo() {
  if (!inPublic(VIDEO)) return null;
  const poster = inPublic(POSTER) ? POSTER : undefined;

  return (
    <section className="border-t border-line bg-white py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 lg:grid-cols-5 lg:gap-14">
        <div className="lg:col-span-2">
          <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">See our office before you visit</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate">
            Find us at Ambwere Plaza, Kitale. The video takes you from the corridor to the reception and the main
            office.
          </p>
        </div>
        <figure className="lg:col-span-3">
          <video
            controls
            playsInline
            preload={poster ? 'none' : 'metadata'}
            poster={poster}
            className="aspect-video w-full rounded-xl bg-ink"
          >
            <source src={VIDEO} type="video/mp4" />
            <a href={VIDEO}>Watch the office video</a>
          </video>
          <figcaption className="mt-3 text-sm text-slate">3D model of our office. The video has music.</figcaption>
        </figure>
      </div>
    </section>
  );
}
