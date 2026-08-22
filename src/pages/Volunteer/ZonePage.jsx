import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import { MapPinIcon } from '@heroicons/react/24/outline';

export default function ZonePage() {
  return (
    <>
      <PageHeader
        eyebrow="Volunteer Console"
        title="Assigned Zone"
        description="View your sector details and responsibilities."
        actions={<Button variant="outline" icon={MapPinIcon}>View Map</Button>}
      />
      <div className="surface p-8 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-50">
          <MapPinIcon className="h-7 w-7 text-emerald-600" />
        </div>
        <p className="mt-4 text-lg font-bold text-ink">Sector C · Alandi</p>
        <p className="mt-1 text-sm text-slate-400">Tents 12–18, Water Station 4</p>
        <p className="mt-6 text-sm text-slate-500">Detailed zone management coming soon.</p>
      </div>
    </>
  );
}
