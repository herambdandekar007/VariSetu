import PageHeader from '../../components/common/PageHeader';
import { MapIcon } from '@heroicons/react/24/outline';

const barricades = [
  { location: 'Main entrance · Alandi', type: 'Vehicle', manned: true },
  { location: 'Route 3 · Yawat crossing', type: 'Pedestrian', manned: true },
  { location: 'Sector C · Water point', type: 'Vehicle', manned: false },
  { location: 'Saswad exit', type: 'Vehicle', manned: true },
];

export default function BarricadesPage() {
  return (
    <>
      <PageHeader eyebrow="Security Console" title="Barricades" description="All active barricades and checkpoints." />
      <div className="surface overflow-hidden">
        <div className="divide-y divide-slate-100">
          {barricades.map((b) => (
            <div key={b.location} className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="text-sm font-bold text-ink">{b.location}</p>
                <p className="text-xs text-slate-400">{b.type} barricade</p>
              </div>
              <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${b.manned ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>{b.manned ? 'Manned' : 'Unmanned'}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
