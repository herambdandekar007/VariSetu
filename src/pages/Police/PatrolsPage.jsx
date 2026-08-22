import PageHeader from '../../components/common/PageHeader';
import { UserGroupIcon } from '@heroicons/react/24/outline';

const patrols = [
  { sector: 'Sector A · Alandi', officers: 3, status: 'On route', lastUpdate: '2 min ago' },
  { sector: 'Sector C · Yawat', officers: 2, status: 'At camp', lastUpdate: '15 min ago' },
  { sector: 'Sector F · Saswad', officers: 4, status: 'Static post', lastUpdate: '8 min ago' },
];

export default function PatrolsPage() {
  return (
    <>
      <PageHeader eyebrow="Security Console" title="Active Patrols" description="Currently deployed patrol units." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {patrols.map((p) => (
          <div key={p.sector} className="surface p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50"><UserGroupIcon className="h-5 w-5 text-blue-600" /></div>
              <div>
                <p className="text-sm font-bold text-ink">{p.sector}</p>
                <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                  p.status === 'On route' ? 'bg-blue-50 text-blue-600' :
                  p.status === 'At camp' ? 'bg-emerald-50 text-emerald-600' :
                  'bg-amber-50 text-amber-600'
                }`}>{p.status}</span>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-500">{p.officers} officers · Last update: {p.lastUpdate}</p>
          </div>
        ))}
      </div>
    </>
  );
}
