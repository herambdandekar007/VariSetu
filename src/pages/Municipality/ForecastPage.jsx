import PageHeader from '../../components/common/PageHeader';
import { ChartBarIcon } from '@heroicons/react/24/outline';

export default function ForecastPage() {
  return (
    <>
      <PageHeader eyebrow="Civic Console" title="AI Forecast" description="AI-driven predictions for crowd, resource, and logistics planning." />
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { label: 'Peak Crowd Today', value: '2.1L @ 14:30', desc: 'Highest density expected in Sector C' },
          { label: 'Water Needed (24h)', value: '48,000 L', desc: 'Based on current pilgrim count + weather' },
          { label: 'Food Required', value: '62,000 meals', desc: '5% increase from yesterday' },
          { label: 'Camp Occupancy', value: '74%', desc: '12 camps at capacity, 8 available' },
        ].map((f) => (
          <div key={f.label} className="surface p-5">
            <p className="label">{f.label}</p>
            <p className="mt-2 text-2xl font-bold text-ink">{f.value}</p>
            <p className="mt-1 text-sm text-slate-400">{f.desc}</p>
          </div>
        ))}
      </div>
    </>
  );
}
