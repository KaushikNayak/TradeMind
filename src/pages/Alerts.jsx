import { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { defaultAlerts } from '../data/sampleData';
import { storage } from '../utils/storage';

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newAlert, setNewAlert] = useState({
    title: '',
    condition: '',
    commodity: '',
    region: '',
    status: 'Watching'
  });

  useEffect(() => {
    const stored = storage.getAlerts();
    if (stored) {
      setAlerts(stored);
    } else {
      setAlerts(defaultAlerts);
      storage.saveAlerts(defaultAlerts);
    }
  }, []);

  const handleCreate = () => {
    setIsCreating(true);
    setNewAlert({
      title: '',
      condition: '',
      commodity: '',
      region: '',
      status: 'Watching'
    });
  };

  const handleSave = () => {
    if (!newAlert.title.trim() || !newAlert.condition.trim()) return;
    
    const alert = {
      id: `alert_${Date.now()}`,
      ...newAlert
    };
    
    const updated = [...alerts, alert];
    setAlerts(updated);
    storage.saveAlerts(updated);
    setIsCreating(false);
    setNewAlert({
      title: '',
      condition: '',
      commodity: '',
      region: '',
      status: 'Watching'
    });
  };

  const handleCancel = () => {
    setIsCreating(false);
    setEditingId(null);
    setNewAlert({
      title: '',
      condition: '',
      commodity: '',
      region: '',
      status: 'Watching'
    });
  };

  const handleEdit = (id) => {
    const alert = alerts.find(a => a.id === id);
    if (alert) {
      setEditingId(id);
      setNewAlert({ ...alert });
    }
  };

  const handleUpdate = () => {
    if (!newAlert.title.trim() || !newAlert.condition.trim()) return;
    
    const updated = alerts.map(a => 
      a.id === editingId ? { ...a, ...newAlert } : a
    );
    setAlerts(updated);
    storage.saveAlerts(updated);
    setEditingId(null);
    setNewAlert({
      title: '',
      condition: '',
      commodity: '',
      region: '',
      status: 'Watching'
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this alert?')) {
      const updated = alerts.filter(a => a.id !== id);
      setAlerts(updated);
      storage.saveAlerts(updated);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Watching':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Waiting':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Triggered':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      default:
        return 'bg-bg-tertiary text-text-secondary border-border-color';
    }
  };

  const commodities = ['Crude Oil', 'Natural Gas', 'Electricity', 'Carbon Credits'];
  const regions = ['North America', 'Europe', 'Asia', 'Germany', 'Netherlands'];
  const statuses = ['Watching', 'Waiting', 'Triggered'];

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2 tracking-tight">Alerts</h1>
          <p className="text-sm text-text-secondary">Manage price and market condition alerts</p>
        </div>
        {!isCreating && !editingId && (
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-4 py-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg font-medium transition-colors"
          >
            <FiPlus className="w-5 h-5" />
            Create Alert
          </button>
        )}
      </div>

      {/* Create/Edit Form */}
      {(isCreating || editingId) && (
        <div className="bg-bg-secondary border border-border-color rounded-xl p-6 mb-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Alert Title</label>
              <input
                type="text"
                value={newAlert.title}
                onChange={(e) => setNewAlert({ ...newAlert, title: e.target.value })}
                placeholder="e.g., WTI Crude crosses $80"
                className="w-full px-4 py-2 bg-bg-tertiary border border-border-color rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Condition</label>
              <input
                type="text"
                value={newAlert.condition}
                onChange={(e) => setNewAlert({ ...newAlert, condition: e.target.value })}
                placeholder="e.g., Price > $80"
                className="w-full px-4 py-2 bg-bg-tertiary border border-border-color rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-blue"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Commodity</label>
              <select
                value={newAlert.commodity}
                onChange={(e) => setNewAlert({ ...newAlert, commodity: e.target.value })}
                className="w-full px-4 py-2 bg-bg-tertiary border border-border-color rounded-lg text-text-primary focus:outline-none focus:border-accent-blue"
              >
                <option value="">Select Commodity</option>
                {commodities.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Region</label>
              <select
                value={newAlert.region}
                onChange={(e) => setNewAlert({ ...newAlert, region: e.target.value })}
                className="w-full px-4 py-2 bg-bg-tertiary border border-border-color rounded-lg text-text-primary focus:outline-none focus:border-accent-blue"
              >
                <option value="">Select Region</option>
                {regions.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Status</label>
              <select
                value={newAlert.status}
                onChange={(e) => setNewAlert({ ...newAlert, status: e.target.value })}
                className="w-full px-4 py-2 bg-bg-tertiary border border-border-color rounded-lg text-text-primary focus:outline-none focus:border-accent-blue"
              >
                {statuses.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={editingId ? handleUpdate : handleSave}
              className="px-6 py-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg font-medium transition-colors"
            >
              {editingId ? 'Update' : 'Create'} Alert
            </button>
            <button
              onClick={handleCancel}
              className="px-6 py-2 bg-bg-tertiary border border-border-color text-text-secondary hover:text-text-primary rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Alerts Grid */}
      <div className="grid grid-cols-1 gap-6">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="bg-bg-secondary border border-border-color rounded-xl p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-text-primary mb-2">{alert.title}</h2>
                <p className="text-sm text-text-secondary mb-3">Condition: {alert.condition}</p>
                <div className="flex items-center gap-3 flex-wrap">
                  {alert.commodity && (
                    <span className="px-3 py-1 bg-bg-tertiary border border-border-color rounded-lg text-xs font-medium text-text-secondary">
                      {alert.commodity}
                    </span>
                  )}
                  {alert.region && (
                    <span className="px-3 py-1 bg-bg-tertiary border border-border-color rounded-lg text-xs font-medium text-text-secondary">
                      {alert.region}
                    </span>
                  )}
                  <span className={`px-3 py-1 border rounded-lg text-xs font-medium ${getStatusColor(alert.status)}`}>
                    {alert.status}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(alert.id)}
                  className="p-2 text-text-tertiary hover:text-text-primary transition-colors"
                  title="Edit"
                >
                  <FiEdit2 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleDelete(alert.id)}
                  className="p-2 text-text-tertiary hover:text-red-400 transition-colors"
                  title="Delete"
                >
                  <FiTrash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

