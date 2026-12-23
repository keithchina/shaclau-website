'use client';

import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, LayersControl, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Ambwere Plaza, Kitale
const HQ: [number, number] = [1.0149396439395928, 35.00065476779693];
const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${HQ[0]},${HQ[1]}`;

type Site = {
  id: string; // matches the project id on the Projects page
  title: string;
  place: string;
  /*
    TOWN-LEVEL positions for now. Replace with the real site
    coordinates from your survey records when you have them.
  */
  position: [number, number];
};

const sites: Site[] = [
  { id: 'maili-tatu-ahp', title: 'Maili Tatu Affordable Housing', place: 'Maili Tatu, Trans-Nzoia', position: [1.2158, 34.7342] },
  { id: 'change-of-use', title: 'Change of Use, Suam Modern Market', place: 'Suam, Trans-Nzoia', position: [1.2135, 34.7385] },
  { id: 'cherangani-water', title: 'Cherangani Water Supply Layout', place: 'Cherangani, Trans-Nzoia', position: [1.1056, 35.1668] },
  { id: 'topographical-bomet', title: 'Topographical Survey & Analysis', place: 'DCC office, Bomet', position: [-0.7813, 35.3416] },
  { id: 'setting-out-turkana', title: 'Setting Out', place: 'Turkana', position: [3.1191, 35.5973] },
  // Site centres from the survey reports (WGS84)
  { id: 'iten-cc-office', title: "County Commissioner's Office topo survey", place: 'Iten, Elgeyo Marakwet', position: [0.671667, 35.509167] },
  { id: 'kerio-valley-dcc', title: 'DCC Office Blocks topo survey', place: 'Kerio Valley, Elgeyo Marakwet', position: [1.10425, 35.637917] },
  // Private client: shown at the town, not the exact plot
  { id: 'kapenguria-road-reserve', title: 'Topo survey & road reserve check', place: 'Kapenguria, West Pokot', position: [1.24, 35.11] },
  // Exact position (from Google Maps)
  { id: 'leveling-milele', title: 'Leveling', place: 'Milele International School, Trans-Nzoia', position: [0.9269367, 35.0979183] },
];

// Branded pins drawn in SVG — no external marker images needed
const hqIcon = L.divIcon({
  className: '',
  iconSize: [40, 52],
  iconAnchor: [20, 50],
  popupAnchor: [0, -46],
  html: `<svg width="40" height="52" viewBox="0 0 40 52" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 50s17-17.5 17-30A17 17 0 0 0 3 20c0 12.5 17 30 17 30Z" fill="#0b3f94" stroke="#fff" stroke-width="2.5"/>
    <circle cx="20" cy="20" r="7.5" fill="#f5a21d"/>
  </svg>`,
});

const siteIcon = L.divIcon({
  className: '',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
  popupAnchor: [0, -12],
  // A survey beacon: orange square with a white border (drops in when its line arrives)
  html: `<div class="beacon-drop"><svg width="22" height="22" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="16" height="16" rx="3" fill="#f5a21d" stroke="#fff" stroke-width="2.5"/>
    <circle cx="11" cy="11" r="2.5" fill="#0a1f47"/>
  </svg></div>`,
});

/*
  On phones and tablets, one finger scrolls the page instead of moving the map.
  Two fingers pinch to zoom and move the map (Leaflet's touch zoom also pans).
  A short hint appears when someone tries to move the map with one finger.
*/
function TouchGuard({ onOneFinger }: { onOneFinger: () => void }) {
  const map = useMap();
  useEffect(() => {
    const el = map.getContainer();
    const handler = (e: TouchEvent) => {
      if (e.touches.length === 1) onOneFinger();
    };
    el.addEventListener('touchmove', handler, { passive: true });
    return () => el.removeEventListener('touchmove', handler);
  }, [map, onOneFinger]);
  return null;
}

/*
  Survey "traverse" lines, on a loop: dashed lines run out from the office to
  each project site in turn, hold, fade, and run out again. Each beacon drops in
  the first time its line arrives and then stays put (so popups keep working).
  The loop pauses while the map is off-screen. Reduced motion: drawn once, static.
*/
const LINE_MS = 1300;
const STAGGER_MS = 300;
const HOLD_MS = 4000;
const FADE_MS = 600;
const GAP_MS = 700;
const DRAW_MS = LINE_MS + STAGGER_MS * (sites.length - 1);
const CYCLE_MS = DRAW_MS + HOLD_MS + FADE_MS + GAP_MS;
const LINE_OPACITY = 0.75;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

type TraverseState = { progress: number[]; opacity: number; landed: boolean[] };

function Traverse() {
  const map = useMap();
  const [state, setState] = useState<TraverseState>(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {
      progress: sites.map(() => (reduce ? 1 : 0)),
      opacity: LINE_OPACITY,
      landed: sites.map(() => reduce),
    };
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let visible = false;
    let elapsed = 0;
    let last = 0;
    let raf = 0;
    let lastPhase = '';

    const tick = (now: number) => {
      if (visible) {
        elapsed += last ? now - last : 0;
        const t = elapsed % CYCLE_MS;
        const phase =
          t < DRAW_MS ? 'draw' : t < DRAW_MS + HOLD_MS ? 'hold' : t < DRAW_MS + HOLD_MS + FADE_MS ? 'fade' : 'gap';
        // Nothing moves during "hold" and "gap": update once on entry, then skip frames
        const still = (phase === 'hold' || phase === 'gap') && phase === lastPhase;
        lastPhase = phase;
        if (still) {
          last = now;
          raf = requestAnimationFrame(tick);
          return;
        }
        const progress = sites.map((_, i) => clamp01((t - i * STAGGER_MS) / LINE_MS));
        const fadeT = clamp01((t - DRAW_MS - HOLD_MS) / FADE_MS);
        setState((prev) => ({
          progress,
          opacity: LINE_OPACITY * (1 - fadeT),
          landed: prev.landed.map((l, i) => l || progress[i] >= 1),
        }));
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        last = 0;
      },
      { threshold: 0.3 }
    );
    io.observe(map.getContainer());
    raf = requestAnimationFrame(tick);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [map]);

  return (
    <>
      {sites.map((site, i) => {
        const p = easeInOut(state.progress[i]);
        const end: [number, number] = [
          HQ[0] + (site.position[0] - HQ[0]) * p,
          HQ[1] + (site.position[1] - HQ[1]) * p,
        ];
        return (
          <Fragment key={site.id}>
            {p > 0 && state.opacity > 0 && (
              <Polyline
                positions={[HQ, end]}
                pathOptions={{ color: '#0b3f94', weight: 2, opacity: state.opacity, dashArray: '6 7', interactive: false }}
              />
            )}
            {state.landed[i] && (
              <Marker position={site.position} icon={siteIcon}>
                <Popup>
                  <div className="font-sans text-sm">
                    <strong className="block text-ink">{site.title}</strong>
                    {site.place}
                    <br />
                    <a href={`/projects#${site.id}`} className="font-semibold">
                      View project
                    </a>
                  </div>
                </Popup>
              </Marker>
            )}
          </Fragment>
        );
      })}
    </>
  );
}

type LocationMapProps = {
  /** Show project sites as well as the office, and zoom out to fit them all */
  showProjects?: boolean;
};

export default function LocationMap({ showProjects = false }: LocationMapProps) {
  // Touch screens (phones, tablets): no one-finger dragging, two-finger gestures only
  const [isTouch] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
  );
  const [showHint, setShowHint] = useState(false);
  const hintTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flashHint = useMemo(
    () => () => {
      setShowHint(true);
      if (hintTimer.current) clearTimeout(hintTimer.current);
      hintTimer.current = setTimeout(() => setShowHint(false), 1400);
    },
    []
  );
  useEffect(() => () => {
    if (hintTimer.current) clearTimeout(hintTimer.current);
  }, []);

  const bounds = useMemo(
    () => L.latLngBounds([HQ, ...sites.map((s) => s.position)]),
    []
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="relative isolate h-[26rem] w-full overflow-hidden rounded-lg border border-line">
        <MapContainer
          {...(showProjects
            ? { bounds, boundsOptions: { padding: [40, 40] as [number, number] } }
            : { center: HQ, zoom: 16 })}
          scrollWheelZoom={false}
          dragging={!isTouch}
          touchZoom
          style={{ height: '100%', width: '100%' }}
        >
          {isTouch && <TouchGuard onOneFinger={flashHint} />}
          <LayersControl position="topright">
            <LayersControl.BaseLayer checked name="Map">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
            </LayersControl.BaseLayer>
            <LayersControl.BaseLayer name="Satellite">
              <TileLayer
                attribution="Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics"
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                maxZoom={19}
              />
            </LayersControl.BaseLayer>
          </LayersControl>

          <Marker position={HQ} icon={hqIcon} zIndexOffset={1000}>
            <Popup>
              <div className="font-sans text-sm">
                <strong className="block text-base text-ink">Shaclau Enterprise Ltd</strong>
                Ambwere Plaza, Kitale
                <br />
                Trans-Nzoia County, Kenya
                <br />
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold">
                  Get directions
                </a>
              </div>
            </Popup>
          </Marker>

          {showProjects && <Traverse />}
        </MapContainer>

        {/* "Use two fingers" hint, shown briefly on touch screens */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[1000] flex items-center justify-center bg-ink/55 px-6 text-center font-semibold text-white transition-opacity duration-300 ${
            showHint ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Use two fingers to move the map
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        {showProjects ? (
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate">
            <li className="flex items-center gap-2">
              <span className="inline-block h-3.5 w-3.5 rounded-full border-2 border-white bg-blue ring-1 ring-blue" />
              Our office
            </li>
            <li className="flex items-center gap-2">
              <span className="inline-block h-3.5 w-3.5 rounded-[3px] border-2 border-white bg-beacon ring-1 ring-beacon" />
              Project sites
            </li>
          </ul>
        ) : (
          <span />
        )}
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-blue px-5 py-3 font-medium text-white transition-colors hover:bg-ink"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          Get directions to our office
        </a>
      </div>
    </div>
  );
}
