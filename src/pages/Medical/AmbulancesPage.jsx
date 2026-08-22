import PageHeader from '../../components/common/PageHeader';
import { TruckIcon } from '@heroicons/react/24/outline';

const ambulances = [
  { id: 'AMB-101', location: 'Sector C', status: 'En route', eta: '4 min' },
  { id: 'AMB-102', location: 'Camp A', status: 'Stationed', eta: '—' },
  { id: 'AMB-103', location: 'Route 3', status: 'En route', eta: '12 min' },
  { id: 'AMB-104', location: 'Sector F', status: 'Returning', eta: '18 min' },
];

export default function AmbulancesPage() {
  return (
    <>
      <PageHeader eyebrow="Medical Command" title="Ambulances" description="Track ambulance locations and availability." />
      <div className="surface overflow-hidden">
        <div className="divide-y divide-slate-100">
          {ambulances.map((a) => (
            <div key={a.id} className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="text-sm font-bold text-ink">{a.id}</p>
                <p className="text-xs text-slate-400">{a.location}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                  a.status === 'En route' ? 'bg-blue-50 text-blue-600' :
                  a.status === 'Stationed' ? 'bg-emerald-50 text-emerald-600' :
                  'bg-amber-50 text-amber-600'
                }`}>{a.status}</span>
                <span className="text-xs font-bold text-slate-400">ETA: {a.eta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
