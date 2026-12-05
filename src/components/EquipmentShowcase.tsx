type EquipmentItem = {
  name: string;
  detail: string;
};

const hardware: EquipmentItem[] = [
  { name: 'RTK GNSS receivers', detail: 'Hi-Target, Foif and Stonex positioning' },
  { name: 'Total stations', detail: 'Precision angle and distance measurement' },
  { name: 'UAV survey drones', detail: 'Aerial mapping and photogrammetry' },
];

const software: EquipmentItem[] = [
  { name: 'ArcGIS Pro', detail: 'Spatial analysis and cartography' },
  { name: 'QGIS', detail: 'Open-source GIS processing' },
  { name: 'Autodesk Civil 3D', detail: 'Terrain and infrastructure modelling' },
  { name: 'AutoCAD', detail: 'Structural and site drafting' },
];

function EquipmentList({ title, items }: { title: string; items: EquipmentItem[] }) {
  return (
    <div>
      <h3 className="font-display text-lg font-bold text-beacon">{title}</h3>
      <dl className="mt-4 divide-y divide-white/10 border-t border-white/10">
        {items.map((item) => (
          <div key={item.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <dt className="font-semibold text-white">{item.name}</dt>
            <dd className="text-sm text-white/65 sm:text-right">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function EquipmentShowcase() {
  return (
    <section className="bg-ink py-20 text-white lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Survey-grade instruments, industry-standard software
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/75">
            Every deliverable is backed by the same equipment and tools used on
            large national infrastructure projects.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <EquipmentList title="In the field" items={hardware} />
          <EquipmentList title="In the office" items={software} />
        </div>
      </div>
    </section>
  );
}
