import { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardDocumentListIcon, HeartIcon, MapPinIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import PageHeader from '../../components/common/PageHeader';
import MetricCard from '../../components/cards/MetricCard';
import Button from '../../components/common/Button';
import { useApp } from '../../context/AppContext';
import Input from '../../components/common/Input';

const metrics = [
  { icon: MapPinIcon, label: 'Assigned Zone', value: 'Zone C · Alandi', helper: 'Sector 4, Tent 12–18', trend: { label: 'On duty', direction: 'up' }, tone: 'green' },
  { icon: ClipboardDocumentListIcon, label: 'Open Requests', value: '08', helper: '5 water, 2 medical, 1 food', trend: { label: '+3 today', direction: 'up' }, tone: 'orange' },
  { icon: HeartIcon, label: "Today's Tasks", value: '12', helper: '4 completed, 8 pending', trend: { label: '33% done', direction: 'down' }, tone: 'blue' },
  { icon: UserGroupIcon, label: 'Nearby Pilgrims', value: '1,240', helper: 'Within your assigned sector', trend: { label: '+5.2%', direction: 'up' }, tone: 'violet' },
];

export default function VolunteerDashboard() {
  const { resources, updateResource } = useApp();
  const [editingResourceId, setEditingResourceId] = useState(null);
  const [editForm, setEditForm] = useState({ available: '', queue: '' });

  const handleEdit = (resource) => {
    setEditingResourceId(resource.id);
    setEditForm({ available: resource.available.toString(), queue: resource.queue.toString() });
  };

  const handleSave = () => {
    if (editingResourceId !== null) {
      updateResource(editingResourceId, {
        available: parseInt(editForm.available, 10),
        queue: parseInt(editForm.queue, 10),
      });
      setEditingResourceId(null);
    }
  };

  const handleCancel = () => {
    setEditingResourceId(null);
  };

  return (
    <>
      <PageHeader
        eyebrow="Volunteer Command Center"
        title="Volunteer Dashboard"
        description="Monitor your zone, manage requests, and assist pilgrims in real time."
        actions={[
          <Button key="report" variant="outline" icon={ClipboardDocumentListIcon}>View Requests</Button>,
          <Button key="checkin" variant="primary" icon={MapPinIcon}>Check In</Button>,
        ]}
      />
      <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {metrics.map((m, i) => <MetricCard key={m.label} {...m} index={i} />)}
      </section>
      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface p-5">
          <p className="label">Quick Actions</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {['Distribute Water', 'First Aid Kit', 'Call Supervisor', 'Mark Safe Zone'].map((action) => (
              <button key={action} className="rounded-2xl border border-slate-100 bg-[#F9FAFB] p-4 text-left text-sm font-bold text-ink transition hover:border-saffron hover:bg-saffron-50 hover:text-saffron">
                {action}
              </button>
            ))}
          </div>
        </motion.div>
        
        {/* Resource Update Section */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface p-5">
          <p className="label">Update Resource Availability</p>
          <div className="mt-4 space-y-4">
            {resources.filter(r => ['water', 'food', 'medical', 'toilet'].includes(r.icon)).map((resource) => (
              <div key={resource.id} className="border border-slate-100 rounded-2xl p-3 bg-slate-50">
                {editingResourceId === resource.id ? (
                  <>
                    <p className="text-sm font-bold text-ink mb-2">{resource.name}</p>
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        label="Availability %"
                        type="number"
                        min="0"
                        max="100"
                        value={editForm.available}
                        onChange={(e) => setEditForm(prev => ({ ...prev, available: e.target.value }))}
                      />
                      <Input
                        label="Queue Length"
                        type="number"
                        min="0"
                        value={editForm.queue}
                        onChange={(e) => setEditForm(prev => ({ ...prev, queue: e.target.value }))}
                      />
                    </div>
                    <div className="mt-2 flex gap-2">
                      <Button onClick={handleSave} className="flex-1 py-2 text-sm">Save</Button>
                      <Button variant="outline" onClick={handleCancel} className="flex-1 py-2 text-sm">Cancel</Button>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-ink">{resource.name}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        {resource.available}% available · Queue: {resource.queue}
                      </p>
                    </div>
                    <Button variant="outline" className="py-1.5 text-xs" onClick={() => handleEdit(resource)}>Update</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface p-5">
          <p className="label">Recent Activity</p>
          <div className="mt-4 space-y-3">
            {[
              { time: '2 min ago', text: 'Water refill requested at Tent 14' },
              { time: '15 min ago', text: 'Pilgrim guided to medical camp' },
              { time: '32 min ago', text: 'Zone C supply drop delivered' },
            ].map((a) => (
              <div key={a.time} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3">
                <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                <div>
                  <p className="text-sm font-medium text-ink">{a.text}</p>
                  <p className="text-xs text-slate-400">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
}
