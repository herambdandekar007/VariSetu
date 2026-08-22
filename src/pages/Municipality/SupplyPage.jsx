import PageHeader from '../../components/common/PageHeader';
import { TruckIcon } from '@heroicons/react/24/outline';

const vehicles = [
  { id: 'WV-1024', type: 'Water Tanker', location: 'Sector C', status: 'En route', eta: '12 min' },
  { id: 'FD-2081', type: 'Food Supply', location: 'Depot B', status: 'Loading', eta: '45 min' },
  { id: 'MD-3092', type: 'Medical Supply', location: 'Camp A', status: 'Arrived', eta: '—' },
  { id: 'SV-4017', type: 'Sanitation', location: 'Sector F', status: 'On site', eta: '—' },
];

export default function SupplyPage() {
  return (
    <>
      <PageHeader eyebrow="Civic Console" title="Supply Vehicles" description="Track supply vehicle locations and ETAs." />
      <div className="surface overflow-hidden">
        <div className="divide-y divide-slate-100">
          {vehicles.map((v) => (
            <div key={v.id} className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-purple-50"><TruckIcon className="h-4 w-4 text-purple-600" /></div>
                <div>
                  <p className="text-sm font-bold text-ink">{v.id}</p>
                  <p className="text-xs text-slate-400">{v.type} · {v.location}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                  v.status === 'En route' ? 'bg-blue-50 text-blue-600' :
                  v.status === 'Arrived' || v.status === 'On site' ? 'bg-emerald-50 text-emerald-600' :
                  'bg-amber-50 text-amber-600'
                }`}>{v.status}</span>
                {v.eta !== '—' && <p className="mt-0.5 text-xs font-bold text-slate-400">ETA: {v.eta}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
