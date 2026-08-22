import { useTranslation } from 'react-i18next';
import { useApp } from '../../context/AppContext';

export default function LiveStatusBar() {
  const { t } = useTranslation();
  const { wariStatus: s } = useApp();

  return (
    <div className="flex items-center gap-3 sm:gap-6 overflow-x-auto px-3 py-2 text-[11px] font-semibold text-slate-600 bg-white/90 border-b border-slate-100">
      <div className="flex items-center gap-1.5 shrink-0">
        <span>🛕</span>
        <span className="text-ink">Current:</span>
        <span className="text-saffron">{s.currentHalt}</span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="text-slate-300">↓</span>
        <span className="text-ink">Next:</span>
        <span>{s.nextHalt}</span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="text-slate-300">⏱</span>
        <span className="text-ink">ETA:</span>
        <span>{s.eta}</span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="text-slate-300">👥</span>
        <span className="text-ink">Pilgrims:</span>
        <span>{s.totalPilgrims}</span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="text-slate-300">🌤</span>
        <span>{s.weather}</span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0 ml-auto">
        <span className={`inline-block h-1.5 w-1.5 rounded-full ${s.crowdStatus === 'Moderate' ? 'bg-amber-400' : 'bg-emerald-500'}`} />
        <span>Crowd: {s.crowdStatus}</span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
        <span>AI: {s.aiStatus}</span>
      </div>
    </div>
  );
}
