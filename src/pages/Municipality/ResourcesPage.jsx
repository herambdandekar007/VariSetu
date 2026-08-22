import PageHeader from '../../components/common/PageHeader';
import { BuildingOffice2Icon } from '@heroicons/react/24/outline';

const resources = [
  { name: 'Water Supply', status: 'Adequate', pct: 92, location: 'All sectors' },
  { name: 'Food Distribution', status: 'Running Low', pct: 65, location: 'Camp B, C' },
  { name: 'Sanitation', status: 'Adequate', pct: 88, location: 'All sectors' },
  { name: 'Power / Lighting', status: 'Adequate', pct: 95, location: 'Main route' },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader eyebrow="Civic Console" title="Resource Health" description="Real-time status of civic resources across the Wari route." />
      <div className="grid gap-4 sm:grid-cols-2">
        {resources.map((r) => (
          <div key={r.name} className="surface p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-ink">{r.name}</p>
              <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                r.status === 'Adequate' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
              }`}>{r.status}</span>
            </div>
            <div className="mt-3">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full ${r.pct > 80 ? 'bg-emerald-500' : r.pct > 60 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${r.pct}%` }} />
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-400">{r.location} · {r.pct}% health</p>
          </div>
        ))}
      </div>
    </>
  );
}
