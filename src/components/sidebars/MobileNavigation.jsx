import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { HomeIcon, MapIcon, UserGroupIcon, WrenchScrewdriverIcon, ShieldExclamationIcon } from '@heroicons/react/24/outline';
import { cn } from '../../utils/format';

const items = [
  { nameKey: 'nav.dashboard', to: '/dashboard', icon: HomeIcon },
  { nameKey: 'nav.crowd', to: '/crowd', icon: UserGroupIcon },
  { nameKey: 'nav.navigation', to: '/navigation', icon: MapIcon },
  { nameKey: 'nav.resources', to: '/resources', icon: WrenchScrewdriverIcon },
];

export default function MobileNavigation() {
  const { t } = useTranslation();

  return (
    <motion.nav
      initial={{ y: 70 }}
      animate={{ y: 0 }}
      className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-around gap-1 rounded-2xl border border-white/60 bg-white/95 px-1 py-2 shadow-float backdrop-blur lg:hidden"
    >
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            cn(
              'flex min-w-14 flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[10px] font-bold transition-colors',
              isActive ? 'text-saffron' : 'text-slate-400 hover:text-slate-600',
            )
          }
        >
          <item.icon className="h-5 w-5" aria-hidden="true" />
          {t(item.nameKey).split(' ')[0]}
        </NavLink>
      ))}
    </motion.nav>
  );
}
