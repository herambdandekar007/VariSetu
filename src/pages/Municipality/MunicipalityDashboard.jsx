import { motion } from 'framer-motion';
import { UserGroupIcon, BuildingOffice2Icon, TruckIcon, CloudIcon, ChartBarIcon } from '@heroicons/react/24/outline';
import PageHeader from '../../components/common/PageHeader';
import MetricCard from '../../components/cards/MetricCard';
import Button from '../../components/common/Button';

const metrics = [
  { icon: UserGroupIcon, label: 'Overall Crowd', value: '1.84L', helper: 'Across all active sectors', trend: { label: '+8.2%', direction: 'up' }, tone: 'orange' },
  { icon: BuildingOffice2Icon, label: 'Resource Health', value: '87%', helper: 'Water: 92% · Food: 81% · Sanitation: 88%', trend: { label: 'Good', direction: 'up' }, tone: 'green' },
  { icon: TruckIcon, label: 'Supply Vehicles', value: '24', helper: '16 active, 8 standby', trend: { label: '+2 today', direction: 'up' }, tone: 'blue' },
  { icon: CloudIcon, label: 'Weather', value: '29°C', helper: 'Light rain expected after 15:00', trend: { label: 'UV moderate', direction: 'up' }, tone: 'violet' },
];

export default function MunicipalityDashboard() {
  return (
    <>
      <PageHeader
        eyebrow="Civic Command Center"
        title="Municipality Dashboard"
        description="Oversee resource health, supply logistics, and AI-driven crowd forecasts."
        actions={[
          <Button key="resources" variant="outline" icon={BuildingOffice2Icon}>Resource Map</Button>,
          <Button key="forecast" variant="primary" icon={ChartBarIcon}>AI Forecast</Button>,
        ]}
      />
      <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {metrics.map((m, i) => <MetricCard key={m.label} {...m} index={i} />)}
      </section>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface p-5">
          <p className="label">AI Forecast</p>
          <div className="mt-4 space-y-3">
            {[
              { metric: 'Peak Crowd Today', value: '2.1L @ 14:30' },
              { metric: 'Water Needed (24h)', value: '48,000 L' },
              { metric: 'Food Required', value: '62,000 meals' },
              { metric: 'Camp Occupancy', value: '74% capacity' },
            ].map((f) => (
              <div key={f.metric} className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                <p className="text-sm text-slate-500">{f.metric}</p>
                <p className="text-sm font-bold text-ink">{f.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface p-5">
          <p className="label">Resource Health</p>
          <div className="mt-4 space-y-4">
            {[
              { name: 'Water Supply', pct: 92, color: 'bg-emerald-500' },
              { name: 'Food Distribution', pct: 81, color: 'bg-blue-500' },
              { name: 'Sanitation', pct: 88, color: 'bg-emerald-500' },
              { name: 'Power / Lighting', pct: 95, color: 'bg-emerald-500' },
            ].map((r) => (
              <div key={r.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-ink">{r.name}</span>
                  <span className="font-bold text-slate-500">{r.pct}%</span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${r.color}`} style={{ width: `${r.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface p-5">
          <p className="label">Supply Vehicles</p>
          <div className="mt-4 space-y-3">
            {[
              { id: 'WV-1024', type: 'Water Tanker', status: 'En route', eta: '12 min' },
              { id: 'FD-2081', type: 'Food Supply', status: 'Loading', eta: '45 min' },
              { id: 'MD-3092', type: 'Medical Supply', status: 'Arrived', eta: '—' },
            ].map((v) => (
              <div key={v.id} className="rounded-xl bg-slate-50 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-ink">{v.id}</p>
                  <span className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${v.status === 'En route' ? 'bg-blue-50 text-blue-600' : v.status === 'Loading' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>{v.status}</span>
                </div>
                <p className="mt-0.5 text-xs text-slate-400">{v.type} · ETA: {v.eta}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
}
