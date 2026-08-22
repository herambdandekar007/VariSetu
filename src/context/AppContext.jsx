import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  crowdTrend as initialCrowdTrend,
  crowdZones as initialCrowdZones,
  mapPoints as initialMapPoints,
  notifications as initialNotifications,
  resources as initialResources,
  wariStatus as initialWariStatus,
  zones as initialZones,
} from '../data/mockData';

const AppContext = createContext(null);

const cloneItems = (items) => items.map((item) => ({ ...item }));

const crowdSimulationSnapshots = [
  { pilgrims: 14820, predicted: 18100, risk: 78, level: 'high', density: 'High', color: '#E53935', crowdStatus: 'Moderate' },
  { pilgrims: 17400, predicted: 20900, risk: 85, level: 'high', density: 'High', color: '#E85D04', crowdStatus: 'High' },
  { pilgrims: 21600, predicted: 25300, risk: 94, level: 'severe', density: 'Severe', color: '#B71C1C', crowdStatus: 'High risk' },
  { pilgrims: 23500, predicted: 26800, risk: 97, level: 'severe', density: 'Severe', color: '#B71C1C', crowdStatus: 'High risk' },
  { pilgrims: 18900, predicted: 21400, risk: 81, level: 'high', density: 'High', color: '#E85D04', crowdStatus: 'High' },
  { pilgrims: 11600, predicted: 13800, risk: 44, level: 'moderate', density: 'Moderate', color: '#F4B400', crowdStatus: 'Moderate' },
];

export function AppProvider({ children }) {
  const [isAccessibilityMode, setIsAccessibilityMode] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState('Pilgrim');
  const [resources, setResources] = useState(initialResources);
  const [mapPoints, setMapPoints] = useState(initialMapPoints);
  const [crowdZones, setCrowdZones] = useState(() => cloneItems(initialCrowdZones));
  const [zones, setZones] = useState(() => cloneItems(initialZones));
  const [notifications, setNotifications] = useState(() => cloneItems(initialNotifications));
  const [crowdTrend, setCrowdTrend] = useState(() => cloneItems(initialCrowdTrend));
  const [wariStatus, setWariStatus] = useState({ ...initialWariStatus });
  const [activeDemo, setActiveDemo] = useState(null);
  const [simulationStep, setSimulationStep] = useState(0);

  // Function to update resource availability/queue
  const updateResource = useCallback((resourceId, updates) => {
    setResources((prev) =>
      prev.map((res) => (res.id === resourceId ? { ...res, ...updates } : res))
    );
    // Also update corresponding map point if exists
    setMapPoints((prev) =>
      prev.map((mp) => {
        if (mp.type === 'water' && mp.label.includes('W-14') && resourceId === 1) {
          return { ...mp, detail: `Available: ${updates.available}% · Queue: ${updates.queue} people` };
        }
        if (mp.type === 'food' && mp.label.includes('F-02') && resourceId === 2) {
          return { ...mp, detail: `Available: ${updates.available}% · Queue: ${updates.queue} people` };
        }
        if (mp.type === 'medical' && mp.label.includes('M-03') && resourceId === 3) {
          return { ...mp, detail: `Available: ${updates.available}% · Queue: ${updates.queue} people` };
        }
        if (mp.type === 'toilet' && mp.label.includes('T-01') && resourceId === 5) {
          return { ...mp, detail: `Available: ${updates.available} units · Queue: ${updates.queue} people` };
        }
        return mp;
      })
    );
  }, []);

  // This local simulation has the same shape that a future Supabase Realtime
  // event can use, so the visual components will not need to be redesigned later.
  const activateCrowdSurge = useCallback(() => {
    if (activeDemo === 'crowd-simulation') return;

    setSimulationStep(0);
    setActiveDemo('crowd-simulation');
  }, [activeDemo]);

  useEffect(() => {
    if (activeDemo !== 'crowd-simulation') return undefined;

    const snapshot = crowdSimulationSnapshots[simulationStep];
    const isCritical = snapshot.risk >= 90;

    setCrowdZones((current) => current.map((zone) => (
      zone.name === 'Loni Market'
        ? {
            ...zone,
            level: snapshot.level,
            pilgrims: snapshot.pilgrims,
            predicted: snapshot.predicted,
            risk: snapshot.risk,
            recommendation: isCritical
              ? 'Avoid Loni Market now. Take the Canal Side Route.'
              : 'Monitor the market crossing. Canal Side Route remains safer.',
          }
        : zone
    )));
    setZones((current) => current.map((zone) => (
      zone.name === 'Loni Market'
        ? {
            ...zone,
            density: snapshot.density,
            people: snapshot.pilgrims.toLocaleString('en-IN'),
            risk: snapshot.risk,
            color: snapshot.color,
            detail: isCritical
              ? 'Simulated crowd surge. Canal-side diversion is active.'
              : 'Simulated crowd movement. The market crossing is being monitored.',
            areaRisk: snapshot.level,
          }
        : zone
    )));
    setCrowdTrend((current) => current.map((point) => {
      if (point.time === '10:00') return { ...point, pilgrims: Math.round(snapshot.pilgrims / 1000), risk: snapshot.risk };
      if (point.time === '12:00') return { ...point, pilgrims: Math.round(snapshot.predicted / 1000), risk: Math.max(snapshot.risk - 8, 0) };
      return point;
    }));
    setWariStatus((current) => ({
      ...current,
      crowdStatus: snapshot.crowdStatus,
      aiStatus: isCritical ? 'Attention' : 'Monitoring',
    }));
    if (isCritical) {
      setNotifications((current) => (
        current.some((notification) => notification.id === 'demo-crowd-surge')
          ? current
          : [
              {
                id: 'demo-crowd-surge',
                title: 'Demo: high crowd at Loni Market',
                text: 'Simulated alert. A safer canal-side route is now recommended.',
                time: 'now',
                type: 'crowd',
              },
              ...current,
            ]
      ));
    }

    const timer = window.setTimeout(() => {
      setSimulationStep((step) => (step + 1) % crowdSimulationSnapshots.length);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [activeDemo, simulationStep]);

  const resetDemoScenario = useCallback(() => {
    setActiveDemo(null);
    setCrowdZones(cloneItems(initialCrowdZones));
    setZones(cloneItems(initialZones));
    setNotifications(cloneItems(initialNotifications));
    setCrowdTrend(cloneItems(initialCrowdTrend));
    setWariStatus({ ...initialWariStatus });
    setSimulationStep(0);
  }, []);

  const value = useMemo(() => ({
    isAccessibilityMode,
    setIsAccessibilityMode,
    isNotificationOpen,
    setIsNotificationOpen,
    selectedRole,
    setSelectedRole,
    resources,
    setResources,
    mapPoints,
    setMapPoints,
    updateResource,
    crowdZones,
    zones,
    notifications,
    crowdTrend,
    wariStatus,
    activeDemo,
    simulationStep,
    activateCrowdSurge,
    resetDemoScenario,
  }), [
    isAccessibilityMode,
    isNotificationOpen,
    selectedRole,
    resources,
    mapPoints,
    updateResource,
    crowdZones,
    zones,
    notifications,
    crowdTrend,
    wariStatus,
    activeDemo,
    simulationStep,
    activateCrowdSurge,
    resetDemoScenario,
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
