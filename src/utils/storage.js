// localStorage utilities

export const storage = {
  // Watchlists
  getWatchlists: () => {
    const stored = localStorage.getItem('trademind_watchlists');
    if (stored) {
      return JSON.parse(stored);
    }
    return null;
  },
  
  saveWatchlists: (watchlists) => {
    localStorage.setItem('trademind_watchlists', JSON.stringify(watchlists));
  },
  
  // Alerts
  getAlerts: () => {
    const stored = localStorage.getItem('trademind_alerts');
    if (stored) {
      return JSON.parse(stored);
    }
    return null;
  },
  
  saveAlerts: (alerts) => {
    localStorage.setItem('trademind_alerts', JSON.stringify(alerts));
  },
  
  // User Preferences
  getPreferences: () => {
    const stored = localStorage.getItem('trademind_preferences');
    if (stored) {
      return JSON.parse(stored);
    }
    return {
      dataSources: {
        'market-data': true,
        'internal-reports': true,
        'news': false
      },
      commodityType: 'all',
      geography: 'all',
      dateRange: 'today'
    };
  },
  
  savePreferences: (preferences) => {
    localStorage.setItem('trademind_preferences', JSON.stringify(preferences));
  },
  
  // Recently Viewed Articles
  getRecentlyViewed: () => {
    const stored = localStorage.getItem('trademind_recently_viewed');
    if (stored) {
      return JSON.parse(stored);
    }
    return [];
  },
  
  addRecentlyViewed: (articleId) => {
    const recent = storage.getRecentlyViewed();
    const filtered = recent.filter(id => id !== articleId);
    const updated = [articleId, ...filtered].slice(0, 10); // Keep last 10
    localStorage.setItem('trademind_recently_viewed', JSON.stringify(updated));
  }
};

