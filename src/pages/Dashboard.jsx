import { FiTrendingUp, FiTrendingDown, FiBarChart2 } from 'react-icons/fi';

const marketData = [
  {
    name: 'WTI Crude',
    price: '$78.45',
    change: '+1.2%',
    trend: 'up',
    region: 'North America'
  },
  {
    name: 'Brent Crude',
    price: '$82.30',
    change: '+0.8%',
    trend: 'up',
    region: 'Europe'
  },
  {
    name: 'TTF Gas',
    price: '€32.85',
    change: '+2.1%',
    trend: 'up',
    region: 'Europe'
  },
  {
    name: 'EU Carbon',
    price: '€82.20',
    change: '-0.5%',
    trend: 'down',
    region: 'Europe'
  }
];

export default function Dashboard() {
  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2 tracking-tight">Market Dashboard</h1>
        <p className="text-sm text-text-secondary">Real-time market snapshot and key indicators</p>
      </div>

      {/* Market Snapshot Cards */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {marketData.map((item, idx) => (
          <div
            key={idx}
            className="bg-bg-secondary border border-border-color rounded-xl p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-1">{item.name}</h3>
                <p className="text-sm text-text-tertiary">{item.region}</p>
              </div>
              <div className={`flex items-center gap-1 ${
                item.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                {item.trend === 'up' ? (
                  <FiTrendingUp className="w-5 h-5" />
                ) : (
                  <FiTrendingDown className="w-5 h-5" />
                )}
              </div>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-text-primary">{item.price}</span>
              <span className={`text-sm font-medium ${
                item.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                {item.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Market Metrics */}
      <div className="bg-bg-secondary border border-border-color rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <FiBarChart2 className="w-6 h-6 text-accent-blue" />
          <h2 className="text-lg font-semibold text-text-primary">Market Overview</h2>
        </div>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <div className="text-sm text-text-tertiary mb-1">Total Volume</div>
            <div className="text-xl font-bold text-text-primary">1.2M contracts</div>
          </div>
          <div>
            <div className="text-sm text-text-tertiary mb-1">Volatility Index</div>
            <div className="text-xl font-bold text-text-primary">18.5</div>
          </div>
          <div>
            <div className="text-sm text-text-tertiary mb-1">Market Sentiment</div>
            <div className="text-xl font-bold text-green-400">Bullish</div>
          </div>
        </div>
      </div>
    </div>
  );
}

