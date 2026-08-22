import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  BoltIcon,
  ExclamationTriangleIcon,
  HeartIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  PhoneIcon,
  PlusIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  UserIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { emergencyCases } from '../../data/mockData';
import { cn } from '../../utils/format';

const emergencyContacts = [
  { name: 'Police', number: '112', icon: ShieldCheckIcon, tone: 'bg-blue-500' },
  { name: 'Ambulance', number: '108', icon: HeartIcon, tone: 'bg-red-500' },
  { name: 'Fire', number: '101', icon: ExclamationTriangleIcon, tone: 'bg-orange-500' },
  { name: 'Volunteer Support', number: '1097', icon: UserGroupIcon, tone: 'bg-emerald-500' },
];

const lostPeople = [
  { id: 1, name: 'Rajesh Pawar', age: 72, gender: 'Male', lastSeen: 'Loni Market, Gate 3', time: '10:45 AM', status: 'Searching', photo: null },
  { id: 2, name: 'Suman Devi', age: 65, gender: 'Female', lastSeen: 'Canal Junction, near water point', time: '11:30 AM', status: 'Searching', photo: null },
  { id: 3, name: 'Ganesh Kale', age: 8, gender: 'Male', lastSeen: 'Yawat Halt, rest area', time: '12:15 PM', status: 'Found - With Volunteer', photo: null },
];

const foundPeople = [
  { id: 1, name: 'Unknown Elderly Woman', age: '~70', gender: 'Female', lastSeen: 'Saswad Entry', time: '01:00 PM', status: 'At medical camp', photo: null },
];

export default function EmergencyPage() {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState('medical');

  const sections = [
    { id: 'medical', label: t('emergency.medicalHelp'), icon: HeartIcon },
    { id: 'sos', label: t('emergency.sosRequests'), icon: ExclamationTriangleIcon },
    { id: 'lost', label: t('emergency.lostPerson'), icon: MagnifyingGlassIcon },
    { id: 'found', label: t('emergency.foundPerson'), icon: UserIcon },
  ];

  return (
    <>
      <PageHeader
        eyebrow={t('emergency.eyebrow')}
        title={t('emergency.title')}
        description={t('emergency.description')}
        actions={
          <Button
            variant="danger"
            icon={BoltIcon}
            onClick={() => toast.error(t('common.error'))}
          >
            {t('common.active')}
          </Button>
        }
      />

      {/* Section tabs */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={cn(
              'flex items-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-bold transition-all',
              activeSection === s.id
                ? 'bg-ink text-white shadow-md'
                : 'bg-white text-slate-600 shadow-sm hover:text-ink hover:shadow-md',
            )}
          >
            <s.icon className="h-5 w-5" aria-hidden="true" />
            {s.label}
          </button>
        ))}
      </div>

      {activeSection === 'medical' && (
        <div className="space-y-6">
          {/* Emergency Contacts */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {emergencyContacts.map((contact) => (
              <button
                key={contact.name}
                onClick={() => toast.success(`Calling ${contact.name} at ${contact.number}...`)}
                className="surface flex items-center gap-4 p-5 text-left transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5"
              >
                <div className={cn('grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-md', contact.tone)}>
                  <contact.icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-base font-bold text-ink">{contact.name}</p>
                  <p className="mt-0.5 text-lg font-bold text-saffron">{contact.number}</p>
                </div>
              </button>
            ))}
          </section>

          {/* Nearby Ambulance */}
          <section className="surface overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <p className="eyebrow">{t('emergency.nearbyAmbulance')}</p>
                <h2 className="text-lg font-bold text-ink">{t('emergency.ambulance')}</h2>
              </div>
              <Badge tone="green" dot>{t('common.live')}</Badge>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-red-50 text-red-500">
                    <HeartIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">Medic 08 · Ambulance MH-12-AB-4321</p>
                    <p className="mt-0.5 text-sm text-slate-500">ETA: 2 min · Loni Market</p>
                  </div>
                </div>
                <Badge tone="red" dot>Responding</Badge>
              </div>
            </div>
          </section>

          {/* Emergency Instructions */}
          <section className="surface p-6">
            <p className="eyebrow">{t('emergency.emergencyInstructions')}</p>
            <h2 className="text-lg font-bold text-ink">{t('common.safe')}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-saffron-50 p-4">
                <p className="text-sm font-bold text-saffron">1. Stay calm</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">Stop walking. Assess the situation. Do not panic.</p>
              </div>
              <div className="rounded-2xl bg-emerald-50 p-4">
                <p className="text-sm font-bold text-forest">2. Call for help</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">Dial 108 for ambulance, 112 for police.</p>
              </div>
              <div className="rounded-2xl bg-blue-50 p-4">
                <p className="text-sm font-bold text-blue-600">3. Share location</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">Tell responders your exact location and situation.</p>
              </div>
            </div>
          </section>
        </div>
      )}

      {activeSection === 'sos' && (
        <section className="surface p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="eyebrow">{t('emergency.sosRequests')}</p>
              <h2 className="text-lg font-bold text-ink">{t('emergency.sosRequests')}</h2>
            </div>
            <Badge tone="red" dot>{emergencyCases.length} {t('common.active')}</Badge>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {emergencyCases.map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-100 bg-white p-5 transition-shadow hover:shadow-card-hover">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-slate-400">{item.id}</p>
                    <p className="mt-1 text-base font-bold text-ink">{item.title}</p>
                  </div>
                  <Badge tone={item.level === 'high' ? 'red' : item.level === 'medium' ? 'orange' : 'green'}>{item.level}</Badge>
                </div>
                <p className="mt-3 flex items-center gap-1 text-sm text-slate-500">
                  <MapPinIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {item.location}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold">
                  <span className="text-slate-400">{item.elapsed} elapsed</span>
                  <span className="text-forest">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <Button variant="danger" icon={PlusIcon} onClick={() => toast.success('SOS request submitted. Help is on the way.')}>
              {t('common.loading')}
            </Button>
          </div>
        </section>
      )}

      {activeSection === 'lost' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="eyebrow">{t('emergency.lostPerson')}</p>
              <h2 className="text-lg font-bold text-ink">{t('emergency.lostPerson')}</h2>
            </div>
            <Button icon={PlusIcon} onClick={() => toast.success('Lost person report submitted.')}>
              {t('emergency.reportLost')}
            </Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {lostPeople.map((person) => (
              <div key={person.id} className="surface overflow-hidden transition-all duration-200 hover:shadow-card-hover">
                <div className="flex items-center gap-4 bg-slate-50 p-5">
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-saffron-50 text-2xl font-bold text-saffron">
                    {person.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-ink">{person.name}</h3>
                    <p className="text-sm text-slate-500">{person.age} yrs · {person.gender}</p>
                  </div>
                </div>
                <div className="space-y-2 p-5">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPinIcon className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    <span className="text-slate-600">{person.lastSeen}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Reported: {person.time}</span>
                    <Badge tone={person.status.includes('Found') ? 'green' : 'red'}>
                      {person.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection === 'found' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="eyebrow">{t('emergency.foundPerson')}</p>
              <h2 className="text-lg font-bold text-ink">{t('emergency.foundPerson')}</h2>
            </div>
            <Button icon={PlusIcon} onClick={() => toast.success('Found person report submitted.')}>
              {t('emergency.reportFound')}
            </Button>
          </div>
          {foundPeople.length === 0 ? (
            <div className="surface flex flex-col items-center py-16 text-center">
              <UserIcon className="h-12 w-12 text-slate-300" aria-hidden="true" />
              <p className="mt-4 text-base font-bold text-slate-500">{t('common.noData')}</p>
              <p className="mt-1 text-sm text-slate-400">{t('emergency.foundPerson')}</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {foundPeople.map((person) => (
                <div key={person.id} className="surface overflow-hidden transition-all duration-200 hover:shadow-card-hover">
                  <div className="flex items-center gap-4 bg-emerald-50 p-5">
                    <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-emerald-100 text-2xl font-bold text-emerald-600">
                      ?
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-ink">{person.name}</h3>
                      <p className="text-sm text-slate-500">{person.age} yrs · {person.gender}</p>
                    </div>
                  </div>
                  <div className="space-y-2 p-5">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPinIcon className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <span className="text-slate-600">{person.lastSeen}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Reported: {person.time}</span>
                      <Badge tone="green">{person.status}</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
