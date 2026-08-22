import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import { ClipboardDocumentListIcon } from '@heroicons/react/24/outline';

const requests = [
  { type: 'Water', from: 'Tent 14, Sector C', status: 'Pending', priority: 'High' },
  { type: 'Medical', from: 'Tent 8, Sector C', status: 'In Progress', priority: 'Critical' },
  { type: 'Food', from: 'Camp 3, Sector B', status: 'Pending', priority: 'Medium' },
  { type: 'Rest Stop', from: 'Sector A entrance', status: 'Resolved', priority: 'Low' },
];

export default function RequestsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Volunteer Console"
        title="Open Requests"
        description="Track and respond to pilgrim assistance requests."
        actions={<Button variant="primary" icon={ClipboardDocumentListIcon}>New Request</Button>}
      />
      <div className="surface overflow-hidden">
        <div className="divide-y divide-slate-100">
          {requests.map((r) => (
            <div key={r.type + r.from} className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="text-sm font-bold text-ink">{r.type}</p>
                <p className="text-xs text-slate-400">{r.from}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                  r.priority === 'Critical' ? 'bg-red-50 text-red-600' :
                  r.priority === 'High' ? 'bg-amber-50 text-amber-600' :
                  'bg-slate-50 text-slate-500'
                }`}>{r.priority}</span>
                <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                  r.status === 'Resolved' ? 'bg-emerald-50 text-emerald-600' :
                  r.status === 'In Progress' ? 'bg-blue-50 text-blue-600' :
                  'bg-slate-50 text-slate-500'
                }`}>{r.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
