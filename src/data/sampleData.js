// Sample data for Watchlists, Portfolio, and Alerts

export const defaultWatchlists = [
  {
    id: "wl_crude",
    name: "Crude Oil Desk — Price Monitors",
    items: [
      { commodity: "WTI Crude", region: "North America" },
      { commodity: "Brent Crude", region: "Europe" },
      { commodity: "Dubai Crude", region: "Asia" }
    ]
  },
  {
    id: "wl_eu_gas_power",
    name: "European Gas & Power Signals",
    items: [
      { commodity: "Natural Gas", region: "Europe" },
      { commodity: "Electricity", region: "Germany" },
      { commodity: "Electricity", region: "Netherlands" }
    ]
  },
  {
    id: "wl_carbon",
    name: "Carbon Markets Overview",
    items: [
      { commodity: "Carbon Credits", region: "Europe" }
    ]
  }
];

export const portfolioSummary = {
  totalValue: "$4,250,000",
  dayPnL: "+$32,400",
  overallPnL: "+$410,800",
  riskExposure: "Moderate"
};

export const portfolioPositions = [
  {
    instrument: "WTI Crude Futures (Jan '26)",
    commodity: "Crude Oil",
    region: "North America",
    quantity: 120,
    avgPrice: "78.40",
    currentPrice: "80.10",
    unrealizedPnL: "+$20,400"
  },
  {
    instrument: "Dutch TTF Gas (Q1 '26)",
    commodity: "Natural Gas",
    region: "Europe",
    quantity: 65,
    avgPrice: "30.10",
    currentPrice: "32.85",
    unrealizedPnL: "+$17,875"
  },
  {
    instrument: "EU Carbon Allowances (EUA)",
    commodity: "Carbon Credits",
    region: "Europe",
    quantity: 500,
    avgPrice: "84.70",
    currentPrice: "82.20",
    unrealizedPnL: "-$1,250"
  }
];

export const defaultAlerts = [
  {
    id: "alert_wti",
    title: "WTI Crude crosses $80",
    condition: "Price > $80",
    commodity: "Crude Oil",
    region: "North America",
    status: "Watching"
  },
  {
    id: "alert_ttf_storage",
    title: "EU Gas Storage < 75%",
    condition: "Storage < 75%",
    commodity: "Natural Gas",
    region: "Europe",
    status: "Waiting"
  },
  {
    id: "alert_carbon_vol",
    title: "Carbon Credit Volatility Spike",
    condition: "Volatility Index > 25",
    commodity: "Carbon Credits",
    region: "Europe",
    status: "Watching"
  }
];

