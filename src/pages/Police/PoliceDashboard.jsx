import { motion } from 'framer-motion';
import { ShieldExclamationIcon, MapIcon, UserGroupIcon, UserIcon, PhoneIcon } from '@heroicons/react/24/outline';
import PageHeader from '../../components/common/PageHeader';
import MetricCard from '../../components/cards/MetricCard';
import Button from '../../components/common/Button';

const metrics = [
  { icon: ShieldExclamationIcon, label: 'High Risk Zones', value: '03', helper: 'Sector A, C, & F flagged', trend: { label: 'Active', direction: 'alert' }, tone: 'red' },
  { icon: MapIcon, label: 'Barricades', value: '18', helper: '12 manned, 6 monitored', trend: { label: 'Stable', direction: 'up' }, tone: 'blue' },
  { icon: UserGroupIcon, label: 'Active Patrols', value: '09', helper: '4 on route, 5 at camps', trend: { label: 'All active', direction: 'up' }, tone: 'green' },
  { icon: UserIcon, label: 'Lost Person Alerts', value: '02', helper: '1 resolved, 1 active search', trend: { label: 'Resolve', direction: 'alert' }, tone: 'orange' },
];

export default function PoliceDashboard() {
  return (
    <>
      <PageHeader
        eyebrow="Security Command Center"
        title="Police Dashboard"
        description="Monitor risk zones, patrols, and emergency calls across the Wari route."
        actions={[
          <Button key="patrol" variant="outline" icon={MapIcon}>Patrol Map</Button>,
          <Button key="alert" variant="danger" icon={ShieldExclamationIcon}>Raise Alert</Button>,
        ]}
      />
      <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {metrics.map((m, i) => <MetricCard key={m.label} {...m} index={i} />)}
      </section>
      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface p-5">
          <p className="label">Emergency Calls</p>
          <div className="mt-4 space-y-3">
            {[
              { type: 'Medical Emergency', location: 'Sector C, Tent 8', time: '3 min ago', priority: 'High' },
              { type: 'Missing Person', location: 'Near Yawat', time: '18 min ago', priority: 'Medium' },
              { type: 'Crowd Disturbance', location: 'Pune Bypass', time: '42 min ago', priority: 'Low' },
            ].map((call) => (
              <div key={call.time} className="flex items-start justify-between rounded-xl bg-slate-50 p-3">
                <div>
                  <p className="text-sm font-bold text-ink">{call.type}</p>
                  <p className="text-xs text-slate-400">{call.location} · {call.time}</p>
                </div>
                <span className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${call.priority === 'High' ? 'bg-red-50 text-red-600' : call.priority === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>{call.priority}</span>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface p-5">
          <p className="label">Active Patrols</p>
          <div className="mt-4 space-y-3">
            {[
              { zone: 'Sector A · Alandi', officers: '3 officers', status: 'On route' },
              { zone: 'Sector C · Yawat', officers: '2 officers', status: 'At camp' },
              { zone: 'Sector F · Saswad', officers: '4 officers', status: 'Static post' },
            ].map((p) => (
              <div key={p.zone} className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                <div>
                  <p className="text-sm font-bold text-ink">{p.zone}</p>
                  <p className="text-xs text-slate-400">{p.officers}</p>
                </div>
                <span className="rounded-lg bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-600">{p.status}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
}
