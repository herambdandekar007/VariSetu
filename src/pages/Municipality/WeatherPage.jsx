import PageHeader from '../../components/common/PageHeader';
import { CloudIcon } from '@heroicons/react/24/outline';

export default function WeatherPage() {
  return (
    <>
      <PageHeader eyebrow="Civic Console" title="Weather" description="Current weather conditions on the Wari route." />
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Temperature', value: '29°C', detail: 'Feels like 32°C' },
          { label: 'Humidity', value: '62%', detail: 'Moderate' },
          { label: 'Wind', value: '12 km/h', detail: 'NW direction' },
        ].map((w) => (
          <div key={w.label} className="surface p-5 text-center">
            <p className="label">{w.label}</p>
            <p className="mt-2 text-3xl font-bold text-ink">{w.value}</p>
            <p className="mt-1 text-xs text-slate-400">{w.detail}</p>
          </div>
        ))}
      </div>
      <div className="surface mt-4 p-5">
        <p className="label">Forecast</p>
        <p className="mt-2 text-sm text-slate-500">Light rain expected after 15:00. UV index: Moderate. Carry hydration and sun protection.</p>
      </div>
    </>
  );
}
