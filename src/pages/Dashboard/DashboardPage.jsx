import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BoltIcon, CloudIcon, ExclamationTriangleIcon, MapPinIcon, TrophyIcon, UserGroupIcon, UserIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import SectionTitle from '../../components/common/SectionTitle';
import Timeline from '../../components/common/Timeline';
import MetricCard from '../../components/cards/MetricCard';
import CrowdTrendChart from '../../components/charts/CrowdTrendChart';
import ResourceUsageChart from '../../components/charts/ResourceUsageChart';
import RouteMap from '../../components/maps/RouteMap';
import { resourceUsage, routeStops } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { cn } from '../../utils/format';

const metrics = [
  { icon: UserGroupIcon, labelKey: 'dashboard.crowdLevel', value: 'Moderate', helper: 'Comfortable flow in your zone', trend: { label: 'Stable', direction: 'up' }, tone: 'green' },
  { icon: UserIcon, labelKey: 'dashboard.todaysWarkaris', value: '1,84,260', helper: 'Across the active corridor', trend: { label: '+8.2%', direction: 'up' }, tone: 'orange' },
  { icon: CloudIcon, labelKey: 'dashboard.weather', value: '29°C', helper: 'Light rain expected after 15:00', trend: { label: 'UV moderate', direction: 'up' }, tone: 'blue' },
  { icon: ExclamationTriangleIcon, labelKey: 'dashboard.activeAlerts', value: '03', helper: '1 needs attention near you', trend: { label: 'Review now', direction: 'alert' }, tone: 'red' },
];

export default function DashboardPage() {
  const { t } = useTranslation();
  const { activateCrowdSurge, notifications } = useApp();

  return (
    <>
      <PageHeader
        eyebrow={t('dashboard.eyebrow', { name: 'Heramb Dandekar' })}
        title={t('dashboard.title')}
        description={t('dashboard.description')}
        actions={
          <>
            <Link to="/navigation">
              <Button variant="outline" icon={MapPinIcon}>{t('dashboard.viewRoute')}</Button>
            </Link>
            <Link to="/emergency">
              <Button variant="danger" icon={ExclamationTriangleIcon}>{t('dashboard.sosHelp')}</Button>
            </Link>
          </>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {metrics.map((metric, index) => (
          <MetricCard key={metric.labelKey} icon={metric.icon} label={t(metric.labelKey)} value={metric.value} helper={metric.helper} trend={metric.trend} tone={metric.tone} index={index} />
        ))}
      </section>

      <section className="mt-6 grid gap-6 2xl:grid-cols-[1.35fr_.65fr]">
        <div className="surface overflow-hidden p-4 sm:p-5">
          <SectionTitle title={t('dashboard.yourRoute')} detail="Alandi to Saswad · live guidance" action={<Badge tone="green" dot>{t('common.safe')}</Badge>} />
          <div className="relative h-[340px] overflow-hidden rounded-2xl">
            <RouteMap />
            <div className="absolute right-4 top-4 z-[401] rounded-2xl bg-white/95 p-3 shadow-lg backdrop-blur">
              <p className="text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">Route</p>
              <p className="mt-1 text-lg font-bold text-ink">8.4 km <span className="text-sm text-slate-400">· 2h 18m</span></p>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-emerald-50 p-3">
              <p className="label !text-emerald-700/70">Route risk</p>
              <p className="mt-1 text-lg font-bold text-forest">{t('common.low')}</p>
            </div>
            <div className="rounded-2xl bg-saffron-50 p-3">
              <p className="label !text-orange-700/70">Next water</p>
              <p className="mt-1 text-lg font-bold text-saffron">180 m</p>
            </div>
            <div className="rounded-2xl bg-blue-50 p-3">
              <p className="label !text-blue-700/70">Next halt</p>
              <p className="mt-1 text-lg font-bold text-blue-700">Yawat · 13:15</p>
            </div>
          </div>
        </div>

        <motion.aside
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="overflow-hidden rounded-3xl bg-ink p-6 text-white shadow-float"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="eyebrow !text-emerald-200">{t('dashboard.aiPrediction')}</p>
              <h2 className="text-xl font-bold">{t('dashboard.pressureForecast')}</h2>
            </div>
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-saffron">
              <BoltIcon className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
          <div className="mt-8 flex items-end gap-4">
            <p className="text-6xl font-bold tracking-tighter text-white">68</p>
            <div className="pb-1">
              <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-100/60">{t('dashboard.riskScore')}</p>
              <Badge tone="orange" className="mt-2 !bg-orange-400/15 !text-orange-200 !ring-orange-300/15">Watch zone</Badge>
            </div>
          </div>
          <div className="mt-7 rounded-2xl bg-white/[.08] p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold">Loni Market</p>
              <p className="text-xs font-bold text-orange-200">10:40–11:20</p>
            </div>
            <p className="mt-2 text-xs leading-5 text-emerald-50/65">Procession crossing may slow the east lane. Your route avoids this corridor.</p>
          </div>
          <div className="mt-4 rounded-2xl border border-white/10 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold">Confidence</span>
              <span className="font-bold text-emerald-200">92%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[92%] rounded-full bg-emerald-300" />
            </div>
          </div>
          <Link to="/crowd" onClick={activateCrowdSurge} className="mt-6 block">
            <Button className="w-full" variant="primary">{t('nav.crowd')}</Button>
          </Link>
        </motion.aside>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_.8fr_.8fr]">
        <article className="surface p-5">
          <SectionTitle title={t('dashboard.crowdMovement')} detail="Active corridor · today" action={<Link to="/analytics" className="text-xs font-bold text-saffron">{t('common.viewAll')}</Link>} />
          <CrowdTrendChart />
        </article>

        <article className="surface p-5">
          <SectionTitle title={t('dashboard.resourceReadiness')} detail="Across your next 10 km" />
          <div className="relative h-[205px]">
            <ResourceUsageChart height={205} />
            <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
              <p className="text-xl font-bold text-ink">77%</p>
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">{t('resources.overallAvailability')}</p>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1">
            {resourceUsage.map((item) => (
              <span key={item.name} className="text-[11px] font-semibold text-slate-500">
                <i className={cn('mr-1 inline-block h-2 w-2 rounded-full', item.name === 'Water' ? 'bg-forest' : item.name === 'Food' ? 'bg-saffron' : item.name === 'Medical' ? 'bg-blue-500' : 'bg-violet-500')} />
                {item.name}
              </span>
            ))}
          </div>
        </article>

        <article className="surface p-5">
          <SectionTitle title={t('dashboard.nextHalt')} detail="Yawat community ground" action={<Badge tone="blue">13:15</Badge>} />
          <div className="rounded-2xl bg-blue-50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-bold text-ink">4.6 km ahead</p>
                <p className="mt-1 text-xs text-slate-500">About 1 hr 12 min walking</p>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-blue-600">
                <TrophyIcon className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              Meals, medical and rest available
            </div>
          </div>
          <div className="mt-5">
            <Timeline
              compact
              items={routeStops.slice(1).map((stop) => ({
                name: stop.name,
                time: stop.time,
                status:
                  stop.status === 'current'
                    ? 'You are here'
                    : stop.status === 'next'
                      ? 'Your next rest point'
                      : 'Overnight halt',
                tone: stop.status === 'current' ? 'bg-forest' : 'bg-slate-300',
              }))}
            />
          </div>
        </article>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[.9fr_1.1fr]">
        <article className="surface p-5">
          <SectionTitle title={t('dashboard.quickActions')} detail="Small actions that keep your group ready" />
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              onClick={() => toast.success('Your group location is shared for the next 4 hours.')}
              className="rounded-2xl border border-slate-100 p-4 text-left transition hover:border-forest hover:bg-emerald-50"
            >
              <UserGroupIcon className="h-5 w-5 text-forest" aria-hidden="true" />
              <p className="mt-4 text-sm font-bold">{t('dashboard.shareLocation')}</p>
              <p className="mt-1 text-xs text-slate-500">Keep family together</p>
            </button>
            <Link
              to="/resources"
              className="rounded-2xl border border-slate-100 p-4 transition hover:border-saffron hover:bg-saffron-50"
            >
              <ExclamationTriangleIcon className="h-5 w-5 text-saffron" aria-hidden="true" />
              <p className="mt-4 text-sm font-bold">{t('dashboard.findEssentials')}</p>
              <p className="mt-1 text-xs text-slate-500">Water, food, medical</p>
            </Link>
          </div>
        </article>

        <article className="surface p-5">
          <SectionTitle title={t('dashboard.latestUpdates')} detail="Selected for your current route" />
          <div className="space-y-3">
            {notifications.map((item) => (
              <div key={item.id} className="flex gap-3 rounded-2xl bg-slate-50 p-3">
                <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-saffron" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="flex justify-between gap-4">
                    <p className="text-sm font-bold text-ink">{item.title}</p>
                    <time className="shrink-0 text-[11px] text-slate-400">{item.time}</time>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </>
  );
}
