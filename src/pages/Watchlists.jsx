import { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { defaultWatchlists } from '../data/sampleData';
import { storage } from '../utils/storage';

export default function Watchlists() {
  const [watchlists, setWatchlists] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newWatchlist, setNewWatchlist] = useState({ name: '', items: [] });
  const [newItem, setNewItem] = useState({ commodity: '', region: '' });

  useEffect(() => {
    const stored = storage.getWatchlists();
    if (stored) {
      setWatchlists(stored);
    } else {
      setWatchlists(defaultWatchlists);
      storage.saveWatchlists(defaultWatchlists);
    }
  }, []);

  const handleCreate = () => {
    setIsCreating(true);
    setNewWatchlist({ name: '', items: [] });
  };

  const handleSave = () => {
    if (!newWatchlist.name.trim()) return;
    
    const watchlist = {
      id: `wl_${Date.now()}`,
      name: newWatchlist.name,
      items: newWatchlist.items
    };
    
    const updated = [...watchlists, watchlist];
    setWatchlists(updated);
    storage.saveWatchlists(updated);
    setIsCreating(false);
    setNewWatchlist({ name: '', items: [] });
  };

  const handleCancel = () => {
    setIsCreating(false);
    setEditingId(null);
    setNewWatchlist({ name: '', items: [] });
  };

  const handleEdit = (id) => {
    const watchlist = watchlists.find(w => w.id === id);
    if (watchlist) {
      setEditingId(id);
      setNewWatchlist({ name: watchlist.name, items: [...watchlist.items] });
    }
  };

  const handleUpdate = () => {
    if (!newWatchlist.name.trim()) return;
    
    const updated = watchlists.map(w => 
      w.id === editingId 
        ? { ...w, name: newWatchlist.name, items: newWatchlist.items }
        : w
    );
    setWatchlists(updated);
    storage.saveWatchlists(updated);
    setEditingId(null);
    setNewWatchlist({ name: '', items: [] });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this watchlist?')) {
      const updated = watchlists.filter(w => w.id !== id);
      setWatchlists(updated);
      storage.saveWatchlists(updated);
    }
  };

  const addItemToWatchlist = () => {
    if (!newItem.commodity.trim() || !newItem.region.trim()) return;
    setNewWatchlist({
      ...newWatchlist,
      items: [...newWatchlist.items, { ...newItem }]
    });
    setNewItem({ commodity: '', region: '' });
  };

  const removeItemFromWatchlist = (index) => {
    setNewWatchlist({
      ...newWatchlist,
      items: newWatchlist.items.filter((_, i) => i !== index)
    });
  };

  const commodities = ['WTI Crude', 'Brent Crude', 'Dubai Crude', 'Natural Gas', 'Electricity', 'Carbon Credits'];
  const regions = ['North America', 'Europe', 'Asia', 'Germany', 'Netherlands'];

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2 tracking-tight">Watchlists</h1>
          <p className="text-sm text-text-secondary">Manage your commodity and region monitoring lists</p>
        </div>
        {!isCreating && !editingId && (
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-4 py-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg font-medium transition-colors"
          >
            <FiPlus className="w-5 h-5" />
            Create Watchlist
          </button>
        )}
      </div>

      {/* Create/Edit Form */}
      {(isCreating || editingId) && (
        <div className="bg-bg-secondary border border-border-color rounded-xl p-6 mb-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-text-primary mb-2">Watchlist Name</label>
            <input
              type="text"
              value={newWatchlist.name}
              onChange={(e) => setNewWatchlist({ ...newWatchlist, name: e.target.value })}
              placeholder="e.g., Crude Oil Desk — Price Monitors"
              className="w-full px-4 py-2 bg-bg-tertiary border border-border-color rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-blue"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-text-primary mb-2">Add Items</label>
            <div className="flex gap-2 mb-2">
              <select
                value={newItem.commodity}
                onChange={(e) => setNewItem({ ...newItem, commodity: e.target.value })}
                className="flex-1 px-4 py-2 bg-bg-tertiary border border-border-color rounded-lg text-text-primary focus:outline-none focus:border-accent-blue"
              >
                <option value="">Select Commodity</option>
                {commodities.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <select
                value={newItem.region}
                onChange={(e) => setNewItem({ ...newItem, region: e.target.value })}
                className="flex-1 px-4 py-2 bg-bg-tertiary border border-border-color rounded-lg text-text-primary focus:outline-none focus:border-accent-blue"
              >
                <option value="">Select Region</option>
                {regions.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
              <button
                onClick={addItemToWatchlist}
                className="px-4 py-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg font-medium transition-colors"
              >
                Add
              </button>
            </div>
            {newWatchlist.items.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {newWatchlist.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-3 py-1.5 bg-bg-tertiary border border-border-color rounded-lg text-sm text-text-secondary"
                  >
                    <span>{item.commodity} - {item.region}</span>
                    <button
                      onClick={() => removeItemFromWatchlist(idx)}
                      className="text-text-tertiary hover:text-text-primary"
                    >
                      <FiX className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={editingId ? handleUpdate : handleSave}
              className="px-6 py-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg font-medium transition-colors"
            >
              {editingId ? 'Update' : 'Create'} Watchlist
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

      {/* Watchlists Grid */}
      <div className="grid grid-cols-1 gap-6">
        {watchlists.map((watchlist) => (
          <div
            key={watchlist.id}
            className="bg-bg-secondary border border-border-color rounded-xl p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-lg font-semibold text-text-primary">{watchlist.name}</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(watchlist.id)}
                  className="p-2 text-text-tertiary hover:text-text-primary transition-colors"
                  title="Edit"
                >
                  <FiEdit2 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleDelete(watchlist.id)}
                  className="p-2 text-text-tertiary hover:text-red-400 transition-colors"
                  title="Delete"
                >
                  <FiTrash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              {watchlist.items.length > 0 ? (
                watchlist.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between px-4 py-2 bg-bg-tertiary border border-border-color rounded-lg"
                  >
                    <div>
                      <span className="text-sm font-medium text-text-primary">{item.commodity}</span>
                      <span className="text-sm text-text-secondary ml-2">• {item.region}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-text-tertiary">No items in this watchlist</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

