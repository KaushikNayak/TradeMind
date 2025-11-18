import { useState } from 'react';
import { storage } from '../utils/storage';

export default function Filters({ preferences, setPreferences }) {
  const [expandedSections, setExpandedSections] = useState({
    dataSources: true,
    commodityType: true,
    geography: false,
    dateRange: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleDataSourceChange = (source) => {
    const updated = {
      ...preferences,
      dataSources: {
        ...preferences.dataSources,
        [source]: !preferences.dataSources[source]
      }
    };
    setPreferences(updated);
    storage.savePreferences(updated);
  };

  const handleCommodityChange = (commodity) => {
    const updated = { ...preferences, commodityType: commodity };
    setPreferences(updated);
    storage.savePreferences(updated);
  };

  const handleGeographyChange = (geo) => {
    const updated = { ...preferences, geography: geo };
    setPreferences(updated);
    storage.savePreferences(updated);
  };

  const handleDateRangeChange = (range) => {
    const updated = { ...preferences, dateRange: range };
    setPreferences(updated);
    storage.savePreferences(updated);
  };

  const [filtersExpanded, setFiltersExpanded] = useState(true);

  return (
    <div className="mb-8">
      <button
        onClick={() => setFiltersExpanded(!filtersExpanded)}
        className="w-full flex justify-between items-center py-3 text-sm font-semibold text-text-primary hover:text-text-secondary transition-colors mb-4"
      >
        <span>Filters</span>
        <svg
          className={`w-4 h-4 text-text-tertiary transition-transform ${
            filtersExpanded ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 16 16"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 10l4-4 4 4" />
        </svg>
      </button>
      
      {filtersExpanded && (
        <div>
      
      {/* Data Sources */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('dataSources')}
          className="w-full flex justify-between items-center py-3 text-sm font-semibold text-text-primary hover:text-text-secondary transition-colors"
        >
          <span>Data Sources</span>
          <svg
            className={`w-4 h-4 text-text-tertiary transition-transform ${
              expandedSections.dataSources ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 16 16"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 10l4-4 4 4" />
          </svg>
        </button>
        {expandedSections.dataSources && (
          <div className="flex flex-col gap-3 pl-1">
            {['market-data', 'internal-reports', 'news'].map((source) => (
              <label
                key={source}
                className="flex items-center gap-3 py-2 cursor-pointer text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                <input
                  type="checkbox"
                  checked={preferences.dataSources[source] || false}
                  onChange={() => handleDataSourceChange(source)}
                  className="hidden"
                />
                <div
                  className={`w-[18px] h-[18px] border-2 rounded transition-all ${
                    preferences.dataSources[source]
                      ? 'bg-accent-blue border-accent-blue'
                      : 'border-text-tertiary'
                  }`}
                >
                  {preferences.dataSources[source] && (
                    <svg className="w-full h-full text-white" fill="none" viewBox="0 0 18 18">
                      <path
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 9l3 3 5-6"
                      />
                    </svg>
                  )}
                </div>
                <span>
                  {source === 'market-data' && 'Market Data'}
                  {source === 'internal-reports' && 'Internal Reports'}
                  {source === 'news' && 'News'}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Commodity Type */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('commodityType')}
          className="w-full flex justify-between items-center py-3 text-sm font-semibold text-text-primary hover:text-text-secondary transition-colors"
        >
          <span>Commodity Type</span>
          <svg
            className={`w-4 h-4 text-text-tertiary transition-transform ${
              expandedSections.commodityType ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 16 16"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 10l4-4 4 4" />
          </svg>
        </button>
        {expandedSections.commodityType && (
          <div className="flex flex-col gap-3 pl-1">
            {['all', 'crude-oil', 'natural-gas', 'electricity', 'carbon-credits'].map((commodity) => (
              <label
                key={commodity}
                className="flex items-center gap-3 py-2 cursor-pointer text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                <input
                  type="radio"
                  name="commodity"
                  value={commodity}
                  checked={preferences.commodityType === commodity}
                  onChange={() => handleCommodityChange(commodity)}
                  className="hidden"
                />
                <div
                  className={`w-[18px] h-[18px] border-2 rounded-full transition-all ${
                    preferences.commodityType === commodity
                      ? 'border-accent-blue'
                      : 'border-text-tertiary'
                  }`}
                >
                  {preferences.commodityType === commodity && (
                    <div className="w-2 h-2 bg-accent-blue rounded-full m-1.5"></div>
                  )}
                </div>
                <span>
                  {commodity === 'all' && 'All'}
                  {commodity === 'crude-oil' && 'Crude Oil'}
                  {commodity === 'natural-gas' && 'Natural Gas'}
                  {commodity === 'electricity' && 'Electricity'}
                  {commodity === 'carbon-credits' && 'Carbon Credits'}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Geography */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('geography')}
          className="w-full flex justify-between items-center py-3 text-sm font-semibold text-text-primary hover:text-text-secondary transition-colors"
        >
          <span>Geography</span>
          <svg
            className={`w-4 h-4 text-text-tertiary transition-transform ${
              expandedSections.geography ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 16 16"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 10l4-4 4 4" />
          </svg>
        </button>
        {expandedSections.geography && (
          <div className="flex flex-col gap-3 pl-1">
            {['all', 'europe', 'north-america', 'asia'].map((geo) => (
              <label
                key={geo}
                className="flex items-center gap-3 py-2 cursor-pointer text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                <input
                  type="radio"
                  name="geography"
                  value={geo}
                  checked={preferences.geography === geo}
                  onChange={() => handleGeographyChange(geo)}
                  className="hidden"
                />
                <div
                  className={`w-[18px] h-[18px] border-2 rounded-full transition-all ${
                    preferences.geography === geo
                      ? 'border-accent-blue'
                      : 'border-text-tertiary'
                  }`}
                >
                  {preferences.geography === geo && (
                    <div className="w-2 h-2 bg-accent-blue rounded-full m-1.5"></div>
                  )}
                </div>
                <span>
                  {geo === 'all' && 'All Regions'}
                  {geo === 'europe' && 'Europe'}
                  {geo === 'north-america' && 'North America'}
                  {geo === 'asia' && 'Asia'}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Date Range */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('dateRange')}
          className="w-full flex justify-between items-center py-3 text-sm font-semibold text-text-primary hover:text-text-secondary transition-colors"
        >
          <span>Date Range</span>
          <svg
            className={`w-4 h-4 text-text-tertiary transition-transform ${
              expandedSections.dateRange ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 16 16"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 10l4-4 4 4" />
          </svg>
        </button>
        {expandedSections.dateRange && (
          <div className="flex flex-col gap-3 pl-1">
            {['today', 'last-7-days', 'last-30-days'].map((range) => (
              <label
                key={range}
                className="flex items-center gap-3 py-2 cursor-pointer text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                <input
                  type="radio"
                  name="dateRange"
                  value={range}
                  checked={preferences.dateRange === range}
                  onChange={() => handleDateRangeChange(range)}
                  className="hidden"
                />
                <div
                  className={`w-[18px] h-[18px] border-2 rounded-full transition-all ${
                    preferences.dateRange === range
                      ? 'border-accent-blue'
                      : 'border-text-tertiary'
                  }`}
                >
                  {preferences.dateRange === range && (
                    <div className="w-2 h-2 bg-accent-blue rounded-full m-1.5"></div>
                  )}
                </div>
                <span>
                  {range === 'today' && 'Today'}
                  {range === 'last-7-days' && 'Last 7 days'}
                  {range === 'last-30-days' && 'Last 30 days'}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
        </div>
      )}
    </div>
  );
}

