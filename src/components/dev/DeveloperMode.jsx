import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { getHomeRoute } from '../../routes/roleRoutes';
import { useNavigate } from 'react-router-dom';

const roles = [
  { id: 'pilgrim', label: 'Pilgrim', emoji: '🚶', color: 'bg-saffron-50 text-saffron' },
  { id: 'volunteer', label: 'Volunteer', emoji: '🫱', color: 'bg-emerald-50 text-emerald-700' },
  { id: 'medical', label: 'Medical', emoji: '🏥', color: 'bg-red-50 text-red-600' },
  { id: 'police', label: 'Police', emoji: '👮', color: 'bg-blue-50 text-blue-700' },
  { id: 'municipality', label: 'Municipality', emoji: '🏛️', color: 'bg-purple-50 text-purple-700' },
];

export default function DeveloperMode() {
  const [open, setOpen] = useState(false);
  const { role, selectRole } = useAuth();
  const { setSelectedRole } = useApp();
  const navigate = useNavigate();
  const activeRole = role?.id || 'pilgrim';

  if (import.meta.env.PROD) return null;

  const handleSwitch = (newRole) => {
    const roleData = { id: newRole.id, label: newRole.label };
    selectRole(roleData);
    setSelectedRole(newRole.label);
    setOpen(false);
    navigate(getHomeRoute(newRole.id));
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 left-6 z-50 grid h-12 w-12 place-items-center rounded-2xl bg-ink text-lg font-bold text-white shadow-float transition hover:scale-105 active:scale-95"
        title="Developer Mode (Dev Only)"
      >
        ⚡
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, x: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              className="fixed bottom-24 left-6 z-50 w-64 rounded-2xl border border-slate-100 bg-white p-4 shadow-float"
            >
              <p className="label mb-3">Developer Mode</p>
              <p className="mb-3 text-xs text-slate-400">Switch roles instantly for testing</p>
              <div className="space-y-1.5">
                {roles.map((r) => {
                  const isActive = r.id === activeRole;
                  return (
                    <button
                      key={r.id}
                      onClick={() => handleSwitch(r)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${isActive ? 'bg-slate-100 text-ink' : 'text-slate-500 hover:bg-slate-50 hover:text-ink'}`}
                    >
                      <span className="text-lg">{r.emoji}</span>
                      <span className="flex-1 text-left">{r.label}</span>
                      {isActive && <span className="h-2 w-2 rounded-full bg-emerald-500" />}
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-[10px] text-slate-300">Hidden in production builds</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
