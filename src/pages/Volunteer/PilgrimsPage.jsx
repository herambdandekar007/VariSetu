import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import { UserGroupIcon } from '@heroicons/react/24/outline';

export default function PilgrimsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Volunteer Console"
        title="Nearby Pilgrims"
        description="Pilgrims in your assigned zone who may need assistance."
        actions={<Button variant="outline" icon={UserGroupIcon}>View All</Button>}
      />
      <div className="surface p-8 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-50">
          <UserGroupIcon className="h-7 w-7 text-emerald-600" />
        </div>
        <p className="mt-4 text-lg font-bold text-ink">1,240 Pilgrims</p>
        <p className="mt-1 text-sm text-slate-400">Within Sector C</p>
        <p className="mt-6 text-sm text-slate-500">Pilgrim directory and check-in coming soon.</p>
      </div>
    </>
  );
}
