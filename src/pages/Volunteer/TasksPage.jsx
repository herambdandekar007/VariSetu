import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import { HeartIcon } from '@heroicons/react/24/outline';

const tasks = [
  { task: 'Water distribution', zone: 'Sector C', due: '13:00', done: false },
  { task: 'Check medical camp stock', zone: 'Camp 2', due: '14:30', done: false },
  { task: 'Guide pilgrims to Yawat halt', zone: 'Route 3', due: '15:00', done: true },
  { task: 'Report road condition', zone: 'Sector A', due: '16:00', done: false },
];

export default function TasksPage() {
  return (
    <>
      <PageHeader
        eyebrow="Volunteer Console"
        title="My Tasks"
        description="Your assigned tasks for today."
        actions={<Button variant="primary" icon={HeartIcon}>Mark All Done</Button>}
      />
      <div className="surface overflow-hidden">
        <div className="divide-y divide-slate-100">
          {tasks.map((t) => (
            <div key={t.task} className="flex items-center gap-4 px-6 py-4">
              <input type="checkbox" defaultChecked={t.done} className="h-5 w-5 rounded-lg border-slate-300 text-saffron accent-saffron" />
              <div className="flex-1">
                <p className={`text-sm font-bold ${t.done ? 'text-slate-300 line-through' : 'text-ink'}`}>{t.task}</p>
                <p className="text-xs text-slate-400">{t.zone} · Due {t.due}</p>
              </div>
              <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${t.done ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>{t.done ? 'Done' : 'Pending'}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
