// Simple keyword-based query parser

export function parseQuery(query, articles) {
  const lowerQuery = query.toLowerCase();
  const results = [];
  
  // Keywords for commodities
  const commodityKeywords = {
    'wti': 'Crude Oil',
    'brent': 'Crude Oil',
    'crude': 'Crude Oil',
    'oil': 'Crude Oil',
    'lng': 'Natural Gas',
    'gas': 'Natural Gas',
    'natural gas': 'Natural Gas',
    'electricity': 'Electricity',
    'wind': 'Electricity',
    'power': 'Electricity',
    'carbon': 'Carbon Credits',
    'credits': 'Carbon Credits'
  };
  
  // Keywords for regions
  const regionKeywords = {
    'germany': 'Germany',
    'europe': 'Europe',
    'eu': 'Europe',
    'north america': 'North America',
    'usa': 'North America',
    'us': 'North America',
    'asia': 'Asia'
  };
  
  // Keywords for sources
  const sourceKeywords = {
    'market data': 'Market Data',
    'internal reports': 'Internal Reports',
    'reports': 'Internal Reports',
    'news': 'News'
  };
  
  // Date keywords
  const dateKeywords = {
    'today': 'today',
    'yesterday': 'yesterday',
    'week': 'last 7 days',
    'month': 'last 30 days'
  };
  
  // Filter articles based on query
  articles.forEach(article => {
    let matchScore = 0;
    
    // Check commodity match
    for (const [keyword, commodity] of Object.entries(commodityKeywords)) {
      if (lowerQuery.includes(keyword) && article.commodity === commodity) {
        matchScore += 2;
      }
    }
    
    // Check region match
    for (const [keyword, region] of Object.entries(regionKeywords)) {
      if (lowerQuery.includes(keyword) && article.region === region) {
        matchScore += 1;
      }
    }
    
    // Check source match
    for (const [keyword, source] of Object.entries(sourceKeywords)) {
      if (lowerQuery.includes(keyword) && article.source === source) {
        matchScore += 1;
      }
    }
    
    // Check title/excerpt match
    if (article.title.toLowerCase().includes(lowerQuery) || 
        article.excerpt.toLowerCase().includes(lowerQuery)) {
      matchScore += 3;
    }
    
    if (matchScore > 0) {
      results.push({ article, score: matchScore });
    }
  });
  
  // Sort by score and return articles
  return results
    .sort((a, b) => b.score - a.score)
    .map(item => item.article);
}

