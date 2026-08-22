import PageHeader from '../../components/common/PageHeader';
import { BeakerIcon } from '@heroicons/react/24/outline';

const items = [
  { name: 'ORS Packets', stock: 85, max: 100 },
  { name: 'Paracetamol', stock: 240, max: 300 },
  { name: 'Bandages (boxes)', stock: 30, max: 50 },
  { name: 'IV Fluids', stock: 18, max: 40 },
  { name: 'Antiseptic (L)', stock: 12, max: 20 },
  { name: 'Glucose (units)', stock: 60, max: 80 },
];

export default function MedicinePage() {
  return (
    <>
      <PageHeader eyebrow="Medical Command" title="Medicine Stock" description="Current inventory levels across all camps." />
      <div className="surface overflow-hidden">
        <div className="divide-y divide-slate-100">
          {items.map((item) => (
            <div key={item.name} className="flex items-center justify-between px-6 py-4">
              <p className="text-sm font-medium text-ink">{item.name}</p>
              <div className="flex items-center gap-4">
                <div className="h-2.5 w-40 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${
                    item.stock / item.max > 0.5 ? 'bg-emerald-500' :
                    item.stock / item.max > 0.25 ? 'bg-amber-500' : 'bg-red-500'
                  }`} style={{ width: `${(item.stock / item.max) * 100}%` }} />
                </div>
                <p className="w-20 text-right text-sm font-bold text-ink">{item.stock}/{item.max}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
