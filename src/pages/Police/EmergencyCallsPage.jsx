import PageHeader from '../../components/common/PageHeader';
import { PhoneIcon } from '@heroicons/react/24/outline';

const calls = [
  { type: 'Medical Emergency', location: 'Sector C, Tent 8', time: '3 min ago', priority: 'High' },
  { type: 'Missing Person', location: 'Near Yawat', time: '18 min ago', priority: 'Medium' },
  { type: 'Crowd Disturbance', location: 'Pune Bypass', time: '42 min ago', priority: 'Low' },
  { type: 'Fire Report', location: 'Camp B outskirts', time: '1h ago', priority: 'High' },
];

export default function EmergencyCallsPage() {
  return (
    <>
      <PageHeader eyebrow="Security Console" title="Emergency Calls" description="Incoming emergency calls requiring dispatch." />
      <div className="surface overflow-hidden">
        <div className="divide-y divide-slate-100">
          {calls.map((c) => (
            <div key={c.time} className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="text-sm font-bold text-ink">{c.type}</p>
                <p className="text-xs text-slate-400">{c.location} · {c.time}</p>
              </div>
              <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                c.priority === 'High' ? 'bg-red-50 text-red-600' :
                c.priority === 'Medium' ? 'bg-amber-50 text-amber-600' :
                'bg-slate-50 text-slate-500'
              }`}>{c.priority}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
