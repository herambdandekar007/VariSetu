import PageHeader from '../../components/common/PageHeader';
import { UserGroupIcon } from '@heroicons/react/24/outline';

const doctors = [
  { name: 'Dr. Prakash Joshi', specialty: 'General', location: 'Camp A', available: true },
  { name: 'Dr. Neha Kale', specialty: 'Emergency', location: 'Mobile Unit 2', available: true },
  { name: 'Dr. Sanjay Patil', specialty: 'Orthopedic', location: 'Camp B', available: false },
  { name: 'Dr. Meera Kulkarni', specialty: 'Pediatric', location: 'Camp C', available: true },
];

export default function DoctorsPage() {
  return (
    <>
      <PageHeader eyebrow="Medical Command" title="Available Doctors" description="Medical personnel currently on duty." />
      <div className="surface overflow-hidden">
        <div className="divide-y divide-slate-100">
          {doctors.map((d) => (
            <div key={d.name} className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-red-50 text-sm font-bold text-red-500">{d.name.split(' ')[1][0]}</div>
                <div>
                  <p className="text-sm font-bold text-ink">{d.name}</p>
                  <p className="text-xs text-slate-400">{d.specialty} · {d.location}</p>
                </div>
              </div>
              <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${d.available ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>{d.available ? 'Available' : 'Busy'}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
