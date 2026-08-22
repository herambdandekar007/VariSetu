import PageHeader from '../../components/common/PageHeader';
import { BuildingOffice2Icon } from '@heroicons/react/24/outline';

const camps = [
  { name: 'Camp A · Alandi', beds: 40, occupied: 28, doctors: 3, status: 'Active' },
  { name: 'Camp B · Yawat', beds: 25, occupied: 20, doctors: 2, status: 'Active' },
  { name: 'Camp C · Saswad', beds: 30, occupied: 15, doctors: 2, status: 'Active' },
];

export default function CampsPage() {
  return (
    <>
      <PageHeader eyebrow="Medical Command" title="Medical Camps" description="Overview of all medical camps on the route." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {camps.map((camp) => (
          <div key={camp.name} className="surface p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-red-50"><BuildingOffice2Icon className="h-5 w-5 text-red-500" /></div>
              <div>
                <p className="text-sm font-bold text-ink">{camp.name}</p>
                <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600">{camp.status}</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div><p className="text-lg font-bold text-ink">{camp.occupied}/{camp.beds}</p><p className="label">Beds</p></div>
              <div><p className="text-lg font-bold text-ink">{camp.doctors}</p><p className="label">Doctors</p></div>
              <div><p className="text-lg font-bold text-ink">{Math.round((camp.occupied / camp.beds) * 100)}%</p><p className="label">Occupied</p></div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
