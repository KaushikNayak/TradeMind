// News fetching service for energy sector news
// Uses NewsAPI.org - requires API key in environment or falls back to demo data

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY || '';
const NEWS_API_URL = 'https://newsapi.org/v2/everything';

// Energy sector keywords for news search
const ENERGY_KEYWORDS = [
  'crude oil', 'WTI', 'Brent', 'natural gas', 'LNG', 'energy trading',
  'oil prices', 'gas prices', 'energy market', 'petroleum', 'refinery',
  'OPEC', 'energy sector', 'electricity', 'renewable energy', 'carbon credits',
  'energy futures', 'energy commodities', 'energy supply', 'energy demand'
];

// Fallback demo news data (enhanced)
const fallbackNews = [
  {
    title: "Oil prices rise on supply concerns and geopolitical tensions",
    description: "Crude oil futures climbed higher as traders assessed supply disruptions and ongoing tensions in key producing regions.",
    url: "https://www.reuters.com/markets/commodities/",
    source: { name: "Reuters" },
    publishedAt: new Date().toISOString(),
    urlToImage: null
  },
  {
    title: "Natural gas prices surge amid cold weather forecasts",
    description: "European natural gas prices jumped as meteorologists predict colder-than-expected weather patterns across the continent.",
    url: "https://www.bloomberg.com/energy",
    source: { name: "Bloomberg" },
    publishedAt: new Date().toISOString(),
    urlToImage: null
  },
  {
    title: "Renewable energy investments reach record highs",
    description: "Global investments in renewable energy infrastructure hit unprecedented levels as countries accelerate transition plans.",
    url: "https://www.ft.com/energy",
    source: { name: "Financial Times" },
    publishedAt: new Date().toISOString(),
    urlToImage: null
  }
];

export async function fetchEnergyNews(limit = 10) {
  // If no API key, return fallback data
  if (!NEWS_API_KEY) {
    console.warn('NewsAPI key not found. Using fallback news data.');
    return fallbackNews.slice(0, limit);
  }

  try {
    // Try to fetch from NewsAPI
    const query = ENERGY_KEYWORDS.slice(0, 3).join(' OR ');
    const url = `${NEWS_API_URL}?q=${encodeURIComponent(query)}&language=en&sortBy=publishedAt&pageSize=${limit}&apiKey=${NEWS_API_KEY}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`NewsAPI error: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.articles && data.articles.length > 0) {
      return data.articles
        .filter(article => article.title && article.url)
        .slice(0, limit)
        .map(article => ({
          title: article.title,
          description: article.description || article.content?.substring(0, 200) || '',
          url: article.url,
          source: article.source,
          publishedAt: article.publishedAt,
          urlToImage: article.urlToImage
        }));
    }
    
    return fallbackNews.slice(0, limit);
  } catch (error) {
    console.error('Error fetching news:', error);
    // Return fallback data on error
    return fallbackNews.slice(0, limit);
  }
}

// Alternative: Fetch from a public RSS feed or use a CORS proxy
export async function fetchEnergyNewsAlternative(limit = 10) {
  try {
    // Using a CORS proxy to fetch from energy news sources
    // Note: In production, you'd want to use your own backend proxy
    const sources = [
      'https://www.reuters.com/business/energy/',
      'https://www.bloomberg.com/energy',
      'https://www.ft.com/energy'
    ];
    
    // For demo purposes, return enhanced fallback data
    // In production, implement proper RSS parsing or use backend API
    return fallbackNews.slice(0, limit);
  } catch (error) {
    console.error('Error fetching alternative news:', error);
    return fallbackNews.slice(0, limit);
  }
}

