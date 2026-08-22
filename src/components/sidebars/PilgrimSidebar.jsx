import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  ChartBarIcon, HomeIcon, MapIcon, ShieldExclamationIcon,
  UserGroupIcon, UserIcon, WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import { cn } from '../../utils/format';
import SidebarFooter from './SidebarFooter';

const primaryNavigation = [
  { nameKey: 'nav.dashboard', to: '/dashboard', icon: HomeIcon },
  { nameKey: 'nav.crowd', to: '/crowd', icon: UserGroupIcon },
  { nameKey: 'nav.navigation', to: '/navigation', icon: MapIcon },
  { nameKey: 'nav.resources', to: '/resources', icon: WrenchScrewdriverIcon },
  { nameKey: 'nav.tracking', to: '/tracking', icon: UserIcon },
];

const controlNavigation = [
  { nameKey: 'nav.emergency', to: '/emergency', icon: ShieldExclamationIcon },
  { nameKey: 'nav.analytics', to: '/analytics', icon: ChartBarIcon },
];

export default function PilgrimSidebar() {
  const { t } = useTranslation();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[250px] flex-col border-r border-slate-100 bg-white px-4 py-5 shadow-sidebar lg:flex">
      <NavLink to="/" className="flex items-center gap-3 px-2 outline-none focus-visible:ring-2 focus-visible:ring-saffron-200 focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-xl">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-saffron text-lg font-bold text-white shadow-[0_8px_20px_rgba(255,122,0,.28)]">व</div>
        <div>
          <p className="text-lg font-bold tracking-tight text-ink">{t('app.name')}</p>
          <p className="-mt-0.5 text-[10px] font-bold uppercase tracking-[.13em] text-forest">{t('app.tagline')}</p>
        </div>
      </NavLink>
      <nav className="mt-10 space-y-1">
        <p className="label px-3 pb-2">{t('nav.pilgrimServices')}</p>
        {primaryNavigation.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => cn('group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-saffron-200 focus-visible:ring-offset-2', isActive ? 'bg-saffron-50 text-saffron' : 'text-slate-500 hover:bg-slate-50 hover:text-ink')}>
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="pilgrim-nav" className="absolute inset-0 rounded-xl bg-saffron-50" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <item.icon className="relative z-10 h-5 w-5" />
                <span className="relative z-10">{t(item.nameKey)}</span>
                {item.nameKey === 'nav.emergency' && <span className="relative z-10 ml-auto h-2 w-2 rounded-full bg-red-500" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <nav className="mt-7 space-y-1">
        <p className="label px-3 pb-2">{t('nav.controlRoom')}</p>
        {controlNavigation.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => cn('group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-saffron-200 focus-visible:ring-offset-2', isActive ? 'bg-saffron-50 text-saffron' : 'text-slate-500 hover:bg-slate-50 hover:text-ink')}>
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="pilgrim-nav-2" className="absolute inset-0 rounded-xl bg-saffron-50" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <item.icon className="relative z-10 h-5 w-5" />
                <span className="relative z-10">{t(item.nameKey)}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <SidebarFooter />
    </aside>
  );
}
