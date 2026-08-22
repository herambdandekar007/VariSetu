import PageHeader from '../../components/common/PageHeader';
import { UserIcon } from '@heroicons/react/24/outline';

const alerts = [
  { name: 'Rajesh Gaikwad', lastSeen: 'Sector C, 14:30', status: 'Active Search', age: 62 },
  { name: 'Sunita Deshpande', lastSeen: 'Camp A, 11:00', status: 'Resolved', age: 45 },
];

export default function LostPersonsPage() {
  return (
    <>
      <PageHeader eyebrow="Security Console" title="Lost Person Alerts" description="Reports of missing pilgrims on the route." />
      <div className="grid gap-4 sm:grid-cols-2">
        {alerts.map((a) => (
          <div key={a.name} className="surface p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-amber-50 text-lg font-bold text-amber-600">
                {a.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="text-sm font-bold text-ink">{a.name}, {a.age}</p>
                <p className="text-xs text-slate-400">Last seen: {a.lastSeen}</p>
              </div>
            </div>
            <span className={`mt-3 inline-block rounded-lg px-2.5 py-1 text-[11px] font-bold ${a.status === 'Active Search' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>{a.status}</span>
          </div>
        ))}
      </div>
    </>
  );
}
