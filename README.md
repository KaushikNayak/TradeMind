# TradeMind - AI Hub for Energy Traders

A modern, dark-themed React application for energy traders to interact with AI-powered market analysis, data sources, and reports.

## Features

### 🎯 Core Functionality
- **Multi-page React Application** with React Router v6
- **Dark Theme Interface** with TailwindCSS
- **AI-Powered Summaries** using local summarizer engine
- **Voice Search** using Web Speech API
- **Real-time Filtering** by data sources, commodity type, geography, and date range
- **localStorage Integration** for watchlists, alerts, and user preferences

### 📄 Pages & Routes
- **AI Hub** (`/ai-hub`) - Main hub with search, summaries, and recommended queries
- **Article View** (`/article/:id`) - Full article details with summarize functionality
- **Watchlists** (`/watchlists`) - Manage commodity and region monitoring lists
- **Portfolio** (`/portfolio`) - Portfolio summary and positions table
- **Alerts** (`/alerts`) - Price and market condition alerts
- **Dashboard** (`/dashboard`) - Market snapshot and key indicators

### 🎨 Design Features
- **Professional Dark Theme** - Black background with dark gray sidebar
- **Consistent Layout** - Left sidebar navigation with filters and user profile
- **Responsive Design** - Adapts to different screen sizes
- **Smooth Animations** - Transitions and hover effects
- **Clean Typography** - Inter font family

## Technology Stack

- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **react-icons** - Icon library (Feather icons)
- **Vite** - Build tool and dev server
- **Web Speech API** - Voice search functionality
- **NewsAPI.org** - Real-time energy sector news (optional, with API key)

## 🚀 Quick Deploy to Netlify

[![Netlify Status](https://api.netlify.com/api/v1/badges/YOUR_BADGE_ID/deploy-status)](https://app.netlify.com/sites/YOUR_SITE_NAME/deploys)

**Ready to deploy?** See [DEPLOYMENT.md](./DEPLOYMENT.md) for a complete step-by-step guide.

**Quick steps:**
1. Push code to GitHub: `git push origin main`
2. Connect repository to Netlify
3. Deploy! (Netlify auto-detects Vite settings)

## Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up NewsAPI (Optional but Recommended):**
   - Get a free API key from [NewsAPI.org](https://newsapi.org/)
   - Create a `.env` file in the root directory
   - Add your API key:
     ```
     VITE_NEWS_API_KEY=your_api_key_here
     ```
   - **Note:** Without an API key, the app will use fallback demo news data

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
.
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # TailwindCSS configuration
├── postcss.config.js       # PostCSS configuration
├── src/
│   ├── main.jsx            # React entry point
│   ├── App.jsx             # Main app component with routing
│   ├── index.css           # Global styles and Tailwind imports
│   ├── components/
│   │   ├── Layout.jsx      # Global layout with sidebar
│   │   └── Filters.jsx     # Filter sidebar component
│   ├── pages/
│   │   ├── AIHub.jsx       # AI Hub homepage
│   │   ├── ArticleView.jsx # Individual article page
│   │   ├── Watchlists.jsx  # Watchlists management
│   │   ├── Portfolio.jsx   # Portfolio overview
│   │   ├── Alerts.jsx      # Alerts management
│   │   └── Dashboard.jsx   # Market dashboard
│   ├── data/
│   │   ├── dummy_news.json  # Sample news articles
│   │   └── sampleData.js   # Sample watchlists, portfolio, alerts
│   └── utils/
│       ├── summarizer.js   # Local AI summary engine
│       ├── storage.js      # localStorage utilities
│       └── searchParser.js # Query parsing logic
└── README.md               # This file
```

## Usage

### Navigation
- Click on navigation items in the sidebar (AI Hub, Watchlists, Portfolio, Alerts, Dashboard)
- The active navigation item is highlighted in blue
- All routes use real URLs (not conditional rendering)

### AI Hub Features
- **Latest News**: View real-time energy sector news with source links (requires NewsAPI key)
- **Query Cards**: Click any of the 4 recommended query cards to see AI-generated summaries
- **Search Bar**: Type your query and press Enter or click the mic icon for voice search
- **Voice Search**: Click the microphone button to use Web Speech API (works best in Chrome/Edge)
- **Enhanced AI Summary**: View comprehensive summaries including:
  - Executive Summary (TL;DR)
  - Key Insights with detailed analysis
  - Market Analysis with trend indicators
  - Trading Implications for actionable insights
  - Detailed Resources with links to source articles
- **Regenerate Summary**: Click "Regenerate Summary" to get a paraphrased version with different wording

### Filtering
- **Data Sources**: Check/uncheck Market Data, Internal Reports, News
- **Commodity Type**: Select All, Crude Oil, Natural Gas, Electricity, Carbon Credits
- **Geography**: Select All Regions, Europe, North America, Asia
- **Date Range**: Select Today, Last 7 days, Last 30 days
- Active filters appear as removable chips above content

### Watchlists
- View default demo watchlists
- Create new watchlists with custom names
- Add items (commodity + region combinations)
- Edit or delete existing watchlists
- All changes saved to localStorage

### Portfolio
- View portfolio summary (Total Value, Day P&L, Overall P&L, Risk Exposure)
- Browse open positions table with detailed information
- See unrealized P&L for each position

### Alerts
- View default demo alerts
- Create new alerts with custom conditions
- Edit or delete existing alerts
- Filter by status (Watching, Waiting, Triggered)
- All changes saved to localStorage

## Example Queries

The following queries work with the local search parser:

1. **"Summarize today's news for WTI crude"** - Get latest news and analysis
2. **"What is the market sentiment on LNG exports?"** - Discover market sentiment
3. **"Show me my current highlights to German wind"** - Access German wind energy insights
4. **"Compare Brent and WTI futures performance"** - Side-by-side comparison

## Data

### News Articles
The app includes 6 sample articles in `src/data/dummy_news.json` covering:
- German offshore wind capacity targets
- WTI crude futures inventory data
- LNG exports to Europe
- Brent-WTI spread analysis
- EU gas storage levels
- Carbon credit prices

### Sample Data
Default watchlists, portfolio positions, and alerts are defined in `src/data/sampleData.js` and loaded on first visit.

## Local Storage

The app uses localStorage to persist:
- **Watchlists** - Custom watchlist configurations
- **Alerts** - User-created alerts
- **Preferences** - Filter preferences (data sources, commodity type, geography, date range)
- **Recently Viewed** - Last 10 viewed articles

## Browser Support

- **Chrome** (latest) - Full support including voice search
- **Edge** (latest) - Full support including voice search
- **Firefox** (latest) - Full support (voice search may have limited support)
- **Safari** (latest) - Full support (voice search may have limited support)

**Note**: Web Speech API works best in Chrome and Edge browsers.

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  'bg-primary': '#000000',
  'bg-secondary': '#0a0a0a',
  'accent-blue': '#3B82F6',
  // ... more colors
}
```

### Adding News Articles
Edit `src/data/dummy_news.json` to add more articles. Each article should have:
- `id` (number)
- `title` (string)
- `excerpt` (string)
- `body` (string)
- `timestamp` (ISO string)
- `commodity` (string)
- `source` (string)
- `region` (string)

### Modifying Summarizer
Edit `src/utils/summarizer.js` to customize the summary generation logic.

## Development Notes

- This is a prototype/demo application
- AI summaries are generated locally using simple text processing
- No backend or external APIs are used
- All data is stored locally in the browser
- Voice search requires browser microphone permissions

## License

This is a prototype project for demonstration purposes.
