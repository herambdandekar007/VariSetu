import { useTranslation } from 'react-i18next';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowDownTrayIcon, ChartBarIcon, ClockIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import MetricCard from '../../components/cards/MetricCard';
import SectionTitle from '../../components/common/SectionTitle';
import CrowdTrendChart from '../../components/charts/CrowdTrendChart';
import { crowdTrend, resourceUsage } from '../../data/mockData';

const zoneData = [
  { zone: 'Loni', flow: 82, capacity: 72 },
  { zone: 'Canal', flow: 53, capacity: 74 },
  { zone: 'Yawat', flow: 39, capacity: 76 },
  { zone: 'Saswad', flow: 61, capacity: 68 },
];

export default function AnalyticsPage() {
  const { t } = useTranslation();

  return (
    <>
      <PageHeader
        eyebrow={t('analytics.eyebrow')}
        title={t('analytics.title')}
        description={t('analytics.description')}
        actions={
          <>
            <Button variant="outline">Today · 08 Jul 2026</Button>
            <Button icon={ArrowDownTrayIcon}>{t('analytics.exportReport')}</Button>
          </>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={UserGroupIcon} label={t('analytics.totalFootfall')} value="1,84,260" helper="18,420 more than yesterday" trend={{ label: '+8.2%', direction: 'up' }} tone="orange" />
        <MetricCard icon={ChartBarIcon} label={t('analytics.predictionAccuracy')} value="92.4%" helper="Validated over last 6 hours" trend={{ label: '+1.7%', direction: 'up' }} tone="green" />
        <MetricCard icon={ClockIcon} label={t('analytics.avgResponseTime')} value="04:18" helper="Across emergency classifications" trend={{ label: '38 sec faster', direction: 'down' }} tone="blue" />
        <MetricCard icon={ChartBarIcon} label={t('analytics.resourceCoverage')} value="77%" helper="Network inventory status" trend={{ label: 'Healthy', direction: 'up' }} tone="violet" />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_.85fr]">
        <article className="surface p-5">
          <SectionTitle title={t('analytics.movementPattern')} detail="Pilgrim count across the active corridor" action={<Badge tone="orange">Peak · 10:40</Badge>} />
          <CrowdTrendChart height={310} />
        </article>
        <article className="surface p-5">
          <SectionTitle title={t('analytics.zoneCapacity')} detail="Current flow against comfortable capacity" />
          <ResponsiveContainer width="100%" height={310}>
            <BarChart data={zoneData} margin={{ top: 10, left: -16, right: 6 }}>
              <CartesianGrid vertical={false} stroke="#edf0ee" />
              <XAxis dataKey="zone" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94A3B8' }} />
              <Tooltip contentStyle={{ borderRadius: 14, border: '1px solid #eef0ee' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="flow" name="Current flow" radius={[6, 6, 0, 0]}>
                {zoneData.map((entry, i) => (
                  <Cell key={entry.zone} fill={['#FF7A00', '#008C45', '#1976D2', '#A855F7'][i]} />
                ))}
              </Bar>
              <Bar dataKey="capacity" name="Safe capacity" fill="#D9E4DE" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </article>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[.85fr_1.15fr]">
        <article className="surface p-5">
          <SectionTitle title="Resource utilization" detail="Available inventory by category" />
          <div className="space-y-5">
            {resourceUsage.map((resource, index) => (
              <div key={resource.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-ink">{resource.name}</span>
                  <span className="font-bold text-slate-500">{resource.available}%</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${resource.available}%`, background: ['#008C45', '#FF7A00', '#1976D2', '#A855F7'][index] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>
        <article className="surface p-5">
          <SectionTitle title="Risk signal movement" detail="AI risk score versus crowd volume" />
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={crowdTrend} margin={{ top: 10, left: -16, right: 8 }}>
              <CartesianGrid vertical={false} stroke="#edf0ee" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94A3B8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94A3B8' }} />
              <Tooltip contentStyle={{ borderRadius: 14, border: '1px solid #eef0ee' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              <Line dataKey="pilgrims" name="Crowd volume" stroke="#008C45" strokeWidth={3} dot={false} />
              <Line dataKey="risk" name="Risk score" stroke="#E53935" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </article>
      </section>
    </>
  );
}
