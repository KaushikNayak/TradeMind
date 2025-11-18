import { portfolioSummary, portfolioPositions } from '../data/sampleData';

export default function Portfolio() {
  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2 tracking-tight">Portfolio</h1>
        <p className="text-sm text-text-secondary">Overview of your trading positions and performance</p>
      </div>

      {/* Portfolio Summary Cards */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-bg-secondary border border-border-color rounded-xl p-6">
          <div className="text-sm text-text-tertiary mb-1">Total Value</div>
          <div className="text-2xl font-bold text-text-primary">{portfolioSummary.totalValue}</div>
        </div>
        <div className="bg-bg-secondary border border-border-color rounded-xl p-6">
          <div className="text-sm text-text-tertiary mb-1">Day P&L</div>
          <div className="text-2xl font-bold text-green-400">{portfolioSummary.dayPnL}</div>
        </div>
        <div className="bg-bg-secondary border border-border-color rounded-xl p-6">
          <div className="text-sm text-text-tertiary mb-1">Overall P&L</div>
          <div className="text-2xl font-bold text-green-400">{portfolioSummary.overallPnL}</div>
        </div>
        <div className="bg-bg-secondary border border-border-color rounded-xl p-6">
          <div className="text-sm text-text-tertiary mb-1">Risk Exposure</div>
          <div className="text-2xl font-bold text-text-primary">{portfolioSummary.riskExposure}</div>
        </div>
      </div>

      {/* Positions Table */}
      <div className="bg-bg-secondary border border-border-color rounded-xl overflow-hidden">
        <div className="p-6 border-b border-border-color">
          <h2 className="text-lg font-semibold text-text-primary">Open Positions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-color">
                <th className="px-6 py-4 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">
                  Instrument
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">
                  Commodity
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">
                  Region
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-text-tertiary uppercase tracking-wider">
                  Quantity
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-text-tertiary uppercase tracking-wider">
                  Avg Price
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-text-tertiary uppercase tracking-wider">
                  Current Price
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-text-tertiary uppercase tracking-wider">
                  Unrealized P&L
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-color">
              {portfolioPositions.map((position, idx) => (
                <tr key={idx} className="hover:bg-bg-tertiary transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-text-primary">{position.instrument}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-text-secondary">{position.commodity}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-text-secondary">{position.region}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="text-sm text-text-primary">{position.quantity}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="text-sm text-text-primary">{position.avgPrice}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="text-sm text-text-primary">{position.currentPrice}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className={`text-sm font-medium ${
                      position.unrealizedPnL.startsWith('+') ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {position.unrealizedPnL}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

