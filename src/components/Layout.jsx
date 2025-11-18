import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiStar, FiBookmark, FiBriefcase, FiBell, FiBarChart2, FiSettings } from 'react-icons/fi';
import Filters from './Filters';
import LatestNews from './LatestNews';
import { storage } from '../utils/storage';

export default function Layout({ children }) {
  const location = useLocation();
  const [preferences, setPreferences] = useState(storage.getPreferences());

  useEffect(() => {
    setPreferences(storage.getPreferences());
  }, []);

  const navItems = [
    { path: '/ai-hub', label: 'AI Hub', icon: FiStar },
    { path: '/watchlists', label: 'Watchlists', icon: FiBookmark },
    { path: '/portfolio', label: 'Portfolio', icon: FiBriefcase },
    { path: '/alerts', label: 'Alerts', icon: FiBell },
    { path: '/dashboard', label: 'Dashboard', icon: FiBarChart2 },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Left Sidebar */}
      <aside className="w-[280px] bg-bg-secondary border-r border-border-color flex flex-col p-6 fixed h-screen overflow-y-auto scrollbar-thin">
        {/* Logo Section */}
        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border-color">
          <div className="flex items-center justify-center">
            <div className="w-6 h-6 bg-accent-blue rounded">
              <div className="w-3 h-3 bg-white rounded m-1.5"></div>
            </div>
          </div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">TradeMind</h1>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1 mb-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || 
                           (item.path === '/ai-hub' && location.pathname === '/');
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-accent-blue text-white'
                    : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Filters Section */}
        <Filters preferences={preferences} setPreferences={setPreferences} />

        {/* User Profile */}
        <div className="mt-auto pt-6 border-t border-border-color flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
            <img
              src="https://ui-avatars.com/api/?name=Alex+Doe&background=3B82F6&color=fff&size=128"
              alt="Alex Doe"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-text-primary">Alex Doe</div>
            <div className="text-xs text-text-tertiary">Energy Trader</div>
          </div>
          <button className="text-text-tertiary hover:text-text-primary transition-colors">
            <FiSettings className="w-5 h-5" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-[280px] mr-[360px] p-12 bg-bg-primary">
        {children}
      </main>

      {/* Right Sidebar - Latest News */}
      <aside className="w-[360px] bg-bg-secondary border-l border-border-color fixed right-0 h-screen overflow-y-auto scrollbar-thin p-6">
        <LatestNews />
      </aside>
    </div>
  );
}

