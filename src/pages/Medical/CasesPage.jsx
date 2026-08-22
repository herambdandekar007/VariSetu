import PageHeader from '../../components/common/PageHeader';
import { HeartIcon } from '@heroicons/react/24/outline';

const cases = [
  { patient: 'Anita Pawar', issue: 'Dehydration', severity: 'Moderate', status: 'Treatment', time: '10m ago' },
  { patient: 'Ramesh Shinde', issue: 'Minor injury', severity: 'Minor', status: 'Discharged', time: '25m ago' },
  { patient: 'Sita Deshmukh', issue: 'Breathlessness', severity: 'Critical', status: 'ICU', time: '1h ago' },
  { patient: 'Vikas More', issue: 'Heat exhaustion', severity: 'Moderate', status: 'Observation', time: '2h ago' },
];

export default function CasesPage() {
  return (
    <>
      <PageHeader eyebrow="Medical Command" title="Active Cases" description="Track all active medical cases on the route." />
      <div className="surface overflow-hidden">
        <div className="divide-y divide-slate-100">
          {cases.map((c) => (
            <div key={c.patient} className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="text-sm font-bold text-ink">{c.patient}</p>
                <p className="text-xs text-slate-400">{c.issue} · {c.time}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                  c.severity === 'Critical' ? 'bg-red-50 text-red-600' :
                  c.severity === 'Moderate' ? 'bg-amber-50 text-amber-600' :
                  'bg-emerald-50 text-emerald-600'
                }`}>{c.severity}</span>
                <span className="rounded-lg bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-500">{c.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
