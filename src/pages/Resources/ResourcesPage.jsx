import { useTranslation } from 'react-i18next';
import { ArrowPathIcon, ChartPieIcon, ExclamationTriangleIcon, MapPinIcon, TruckIcon } from '@heroicons/react/24/outline';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import SectionTitle from '../../components/common/SectionTitle';
import MetricCard from '../../components/cards/MetricCard';
import ResourceCard from '../../components/cards/ResourceCard';
import RouteMap from '../../components/maps/RouteMap';
import ResourceUsageChart from '../../components/charts/ResourceUsageChart';
import { resources } from '../../data/mockData';

export default function ResourcesPage() {
  const { t } = useTranslation();

  return (
    <>
      <PageHeader
        eyebrow={t('resources.eyebrow')}
        title={t('resources.title')}
        description={t('resources.description')}
        actions={<Button icon={ArrowPathIcon}>{t('resources.syncInventories')}</Button>}
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={ChartPieIcon} label={t('resources.overallAvailability')} value="77%" helper="Across 42 active points" trend={{ label: '+4% today', direction: 'up' }} tone="green" />
        <MetricCard icon={TruckIcon} label={t('resources.supplyVehicles')} value="18" helper="6 arrivals before noon" trend={{ label: 'On schedule', direction: 'up' }} tone="blue" />
        <MetricCard icon={MapPinIcon} label={t('resources.activeCamps')} value="36" helper="Within the active corridor" trend={{ label: 'All staffed', direction: 'up' }} tone="orange" />
        <MetricCard icon={ExclamationTriangleIcon} label={t('resources.shortageWatches')} value="02" helper="Food and shelter capacity" trend={{ label: 'Review', direction: 'alert' }} tone="red" />
      </section>

      <section className="mt-6 grid gap-6 2xl:grid-cols-[.9fr_1.1fr]">
        <article className="surface p-5">
          <SectionTitle title={t('resources.resourceReadiness')} detail="Availability across the corridor" action={<Badge tone="green" dot>{t('common.healthy')}</Badge>} />
          <div className="relative h-[280px]">
            <ResourceUsageChart height={280} />
            <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
              <div>
                <p className="text-4xl font-bold text-ink">77%</p>
                <p className="label mt-1">{t('resources.overallAvailability')}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-4">
            <div>
              <p className="h-2 w-2 rounded-full bg-forest" />
              <p className="mt-2 text-xs font-bold">{t('resources.waterPoints')}</p>
              <p className="text-xs text-slate-400">82% stocked</p>
            </div>
            <div>
              <p className="h-2 w-2 rounded-full bg-saffron" />
              <p className="mt-2 text-xs font-bold">{t('resources.foodDistribution')}</p>
              <p className="text-xs text-slate-400">64% stocked</p>
            </div>
            <div>
              <p className="h-2 w-2 rounded-full bg-blue-500" />
              <p className="mt-2 text-xs font-bold">{t('resources.medicalCamps')}</p>
              <p className="text-xs text-slate-400">91% stocked</p>
            </div>
            <div>
              <p className="h-2 w-2 rounded-full bg-violet-500" />
              <p className="mt-2 text-xs font-bold">{t('resources.toilets')}</p>
              <p className="text-xs text-slate-400">71% stocked</p>
            </div>
          </div>
        </article>

        <article className="surface p-5">
          <SectionTitle title={t('resources.waterPoints')} detail="Stock levels by type" />
          <div className="mt-2 space-y-3">
            {resources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </article>
      </section>
    </>
  );
}
