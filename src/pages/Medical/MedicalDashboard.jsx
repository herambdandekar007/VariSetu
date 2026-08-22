import { motion } from 'framer-motion';
import { HeartIcon, UserGroupIcon, TruckIcon, BuildingOffice2Icon, BeakerIcon } from '@heroicons/react/24/outline';
import PageHeader from '../../components/common/PageHeader';
import MetricCard from '../../components/cards/MetricCard';
import Button from '../../components/common/Button';

const metrics = [
  { icon: HeartIcon, label: 'Active Cases', value: '14', helper: '3 critical, 5 moderate, 6 minor', trend: { label: 'Critical', direction: 'alert' }, tone: 'red' },
  { icon: UserGroupIcon, label: 'Available Doctors', value: '08', helper: '4 on site, 4 on call', trend: { label: '+2 today', direction: 'up' }, tone: 'green' },
  { icon: TruckIcon, label: 'Ambulances', value: '06', helper: '4 en route, 2 stationed', trend: { label: 'All active', direction: 'up' }, tone: 'blue' },
  { icon: BuildingOffice2Icon, label: 'Medical Camps', value: '12', helper: '8 primary, 4 mobile units', trend: { label: 'Operational', direction: 'up' }, tone: 'violet' },
];

export default function MedicalDashboard() {
  return (
    <>
      <PageHeader
        eyebrow="Medical Command Center"
        title="Medical Dashboard"
        description="Track cases, allocate ambulances, and monitor camp readiness."
        actions={[
          <Button key="cases" variant="outline" icon={HeartIcon}>View Cases</Button>,
          <Button key="alert" variant="danger" icon={TruckIcon}>Dispatch Ambulance</Button>,
        ]}
      />
      <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {metrics.map((m, i) => <MetricCard key={m.label} {...m} index={i} />)}
      </section>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface p-5 lg:col-span-2">
          <p className="label">Medicine Stock</p>
          <div className="mt-4 space-y-3">
            {[
              { name: 'ORS Packets', stock: 85, max: 100 },
              { name: 'Paracetamol', stock: 240, max: 300 },
              { name: 'Bandages (boxes)', stock: 30, max: 50 },
              { name: 'IV Fluids', stock: 18, max: 40 },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <p className="text-sm font-medium text-ink">{item.name}</p>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-32 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${item.stock / item.max > 0.5 ? 'bg-emerald-500' : item.stock / item.max > 0.25 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${(item.stock / item.max) * 100}%` }} />
                  </div>
                  <p className="w-16 text-right text-xs font-bold text-slate-500">{item.stock}/{item.max}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface p-5">
          <p className="label">Recent Cases</p>
          <div className="mt-4 space-y-3">
            {[
              { name: 'Dehydration', time: '10m ago', severity: 'Moderate' },
              { name: 'Minor injury', time: '25m ago', severity: 'Minor' },
              { name: 'Breathlessness', time: '1h ago', severity: 'Critical' },
            ].map((c) => (
              <div key={c.name} className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                <div>
                  <p className="text-sm font-bold text-ink">{c.name}</p>
                  <p className="text-xs text-slate-400">{c.time}</p>
                </div>
                <span className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${c.severity === 'Critical' ? 'bg-red-50 text-red-600' : c.severity === 'Moderate' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>{c.severity}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
}
