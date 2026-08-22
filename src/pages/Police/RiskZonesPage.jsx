import PageHeader from '../../components/common/PageHeader';
import { ShieldExclamationIcon } from '@heroicons/react/24/outline';

const zones = [
  { name: 'Sector A · Alandi', level: 'High', recommendation: 'Increase patrol presence', activeUnits: 4 },
  { name: 'Sector C · Yawat', level: 'Moderate', recommendation: 'Monitor crowd flow', activeUnits: 2 },
  { name: 'Sector F · Saswad', level: 'Low', recommendation: 'Routine check', activeUnits: 1 },
];

export default function RiskZonesPage() {
  return (
    <>
      <PageHeader eyebrow="Security Console" title="High Risk Zones" description="Areas requiring increased security attention." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {zones.map((z) => (
          <div key={z.name} className="surface p-5">
            <div className="flex items-center justify-between">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-red-50"><ShieldExclamationIcon className="h-5 w-5 text-red-500" /></div>
              <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                z.level === 'High' ? 'bg-red-50 text-red-600' :
                z.level === 'Moderate' ? 'bg-amber-50 text-amber-600' :
                'bg-emerald-50 text-emerald-600'
              }`}>{z.level} Risk</span>
            </div>
            <p className="mt-3 text-sm font-bold text-ink">{z.name}</p>
            <p className="mt-1 text-xs text-slate-400">{z.recommendation}</p>
            <p className="mt-3 text-xs font-bold text-slate-500">{z.activeUnits} units deployed</p>
          </div>
        ))}
      </div>
    </>
  );
}
