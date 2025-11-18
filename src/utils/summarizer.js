// Enhanced Local AI Summary Engine with better analysis and links

export function summarize(items, query) {
  if (!items || items.length === 0) {
    return {
      tldr: "No articles found matching your query.",
      bullets: [],
      confidence: "Low",
      sourcesUsed: [],
      analysis: "",
      marketImplications: [],
      relatedLinks: []
    };
  }

  // Single article summary - enhanced
  if (items.length === 1) {
    const article = items[0];
    const fullText = `${article.excerpt} ${article.body || ''}`;
    
    // Extract key information
    const priceMentions = extractPriceInfo(fullText);
    const trendAnalysis = analyzeTrend(fullText);
    const keyEntities = extractEntities(fullText);
    
    return {
      tldr: generateEnhancedTLDR(article, priceMentions, trendAnalysis),
      bullets: [
        article.excerpt,
        extractKeyInsight(fullText),
        generateMarketContext(article, priceMentions)
      ].filter(Boolean),
      confidence: "Medium",
      sourcesUsed: [article.title],
      analysis: generateAnalysis(article, trendAnalysis, keyEntities),
      marketImplications: generateMarketImplications(article, priceMentions),
      relatedLinks: [
        { text: "Read full article", url: article.url || `/article/${article.id}` },
        { text: "Market data", url: "#market-data" },
        { text: "Related reports", url: "#reports" }
      ]
    };
  }

  // Multiple articles - comprehensive analysis
  const excerpts = items.map(item => item.excerpt);
  const titles = items.map(item => item.title);
  const allText = items.map(item => `${item.excerpt} ${item.body || ''}`).join(' ');
  
  // Cross-article analysis
  const commonThemes = extractCommonThemes(items);
  const priceTrends = extractPriceTrends(allText);
  const marketSentiment = analyzeMarketSentiment(allText);
  
  // Determine confidence based on number of articles
  let confidence = "Low";
  if (items.length >= 3) {
    confidence = "High";
  } else if (items.length === 2) {
    confidence = "Medium";
  }

  return {
    tldr: generateMultiArticleTLDR(items, commonThemes, marketSentiment),
    bullets: generateKeyPoints(items, commonThemes),
    confidence,
    sourcesUsed: titles,
    analysis: generateComprehensiveAnalysis(items, commonThemes, priceTrends, marketSentiment),
    marketImplications: generateMultiArticleImplications(items, priceTrends),
    relatedLinks: items.slice(0, 5).map((item, idx) => ({
      text: `Article ${idx + 1}: ${item.title.substring(0, 50)}...`,
      url: item.url || `/article/${item.id}`
    }))
  };
}

// Helper functions for enhanced summarization

function extractPriceInfo(text) {
  const pricePattern = /\$[\d,]+\.?\d*/g;
  const prices = text.match(pricePattern) || [];
  return prices;
}

function extractEntities(text) {
  const entities = {
    commodities: [],
    regions: [],
    companies: []
  };
  
  const commodityKeywords = ['WTI', 'Brent', 'crude', 'oil', 'gas', 'LNG', 'electricity', 'carbon'];
  const regionKeywords = ['Europe', 'North America', 'Asia', 'Germany', 'US', 'EU'];
  
  commodityKeywords.forEach(keyword => {
    if (text.toLowerCase().includes(keyword.toLowerCase())) {
      entities.commodities.push(keyword);
    }
  });
  
  regionKeywords.forEach(keyword => {
    if (text.includes(keyword)) {
      entities.regions.push(keyword);
    }
  });
  
  return entities;
}

function analyzeTrend(text) {
  const bullish = ['rise', 'increase', 'up', 'surge', 'gain', 'higher', 'climb'];
  const bearish = ['fall', 'decrease', 'down', 'drop', 'decline', 'lower', 'slip'];
  
  const lowerText = text.toLowerCase();
  const bullishCount = bullish.filter(word => lowerText.includes(word)).length;
  const bearishCount = bearish.filter(word => lowerText.includes(word)).length;
  
  if (bullishCount > bearishCount) return 'bullish';
  if (bearishCount > bullishCount) return 'bearish';
  return 'neutral';
}

function extractCommonThemes(articles) {
  const themes = [];
  const allText = articles.map(a => `${a.title} ${a.excerpt}`).join(' ').toLowerCase();
  
  if (allText.includes('inventory') || allText.includes('storage')) themes.push('Supply & Storage');
  if (allText.includes('demand') || allText.includes('consumption')) themes.push('Demand Dynamics');
  if (allText.includes('price') || allText.includes('futures')) themes.push('Price Movements');
  if (allText.includes('geopolitical') || allText.includes('tension')) themes.push('Geopolitical Factors');
  if (allText.includes('production') || allText.includes('output')) themes.push('Production Levels');
  
  return themes.length > 0 ? themes : ['Market Analysis'];
}

function extractPriceTrends(text) {
  const trends = [];
  if (text.match(/rise|increase|up|surge/i)) trends.push('Price Increase');
  if (text.match(/fall|decrease|down|drop/i)) trends.push('Price Decrease');
  if (text.match(/stable|steady|unchanged/i)) trends.push('Price Stability');
  return trends;
}

function analyzeMarketSentiment(text) {
  const positive = (text.match(/positive|bullish|optimistic|strong|growth/i) || []).length;
  const negative = (text.match(/negative|bearish|pessimistic|weak|decline/i) || []).length;
  
  if (positive > negative) return 'Bullish';
  if (negative > positive) return 'Bearish';
  return 'Neutral';
}

function generateEnhancedTLDR(article, prices, trend) {
  let tldr = article.excerpt;
  
  if (prices.length > 0) {
    tldr += ` Current pricing indicators show ${prices.join(', ')}.`;
  }
  
  if (trend === 'bullish') {
    tldr += ' Market sentiment appears positive with upward momentum.';
  } else if (trend === 'bearish') {
    tldr += ' Market sentiment appears cautious with downward pressure.';
  }
  
  return tldr;
}

function generateMultiArticleTLDR(articles, themes, sentiment) {
  return `Analysis of ${articles.length} articles covering ${themes.join(', ')}. ` +
         `Overall market sentiment: ${sentiment}. ` +
         `Key developments include price movements, supply dynamics, and regional market conditions.`;
}

function extractKeyInsight(text) {
  // Extract the most important sentence (usually contains numbers or key terms)
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 20);
  if (sentences.length > 0) {
    // Prefer sentences with numbers or key terms
    const important = sentences.find(s => 
      /\d/.test(s) || 
      /price|market|supply|demand|inventory|production/i.test(s)
    );
    return important || sentences[0];
  }
  return null;
}

function generateMarketContext(article, prices) {
  if (prices.length > 0) {
    return `Market pricing: ${prices.join(', ')}. This reflects current trading conditions and market dynamics.`;
  }
  return `Market conditions are being influenced by factors mentioned in the article.`;
}

function generateAnalysis(article, trend, entities) {
  let analysis = `This article discusses developments in `;
  
  if (entities.commodities.length > 0) {
    analysis += `${entities.commodities.join(' and ')} markets`;
  } else {
    analysis += 'energy markets';
  }
  
  if (entities.regions.length > 0) {
    analysis += `, with focus on ${entities.regions.join(', ')}`;
  }
  
  analysis += `. The trend analysis suggests a ${trend} market sentiment. `;
  analysis += `Key factors include supply-demand dynamics, regulatory changes, and market participant behavior.`;
  
  return analysis;
}

function generateComprehensiveAnalysis(articles, themes, trends, sentiment) {
  let analysis = `Comprehensive analysis across ${articles.length} articles reveals `;
  analysis += `key themes: ${themes.join(', ')}. `;
  
  if (trends.length > 0) {
    analysis += `Price trends indicate: ${trends.join(', ')}. `;
  }
  
  analysis += `Overall market sentiment is ${sentiment.toLowerCase()}. `;
  analysis += `Traders should monitor these developments closely as they may impact short-term price movements and long-term market structure.`;
  
  return analysis;
}

function generateKeyPoints(articles, themes) {
  const points = [];
  
  // Extract key points from each article
  articles.slice(0, 3).forEach((article, idx) => {
    const excerpt = article.excerpt;
    if (excerpt) {
      points.push(`${excerpt}`);
    }
  });
  
  // Add theme-based insights
  if (themes.includes('Supply & Storage')) {
    points.push('Supply and storage levels are critical factors affecting current market conditions.');
  }
  if (themes.includes('Price Movements')) {
    points.push('Price movements reflect underlying supply-demand imbalances and market expectations.');
  }
  
  return points.slice(0, 5); // Limit to 5 key points
}

function generateMarketImplications(article, prices) {
  const implications = [];
  
  if (prices.length > 0) {
    implications.push(`Current pricing levels (${prices.join(', ')}) suggest market participants are adjusting positions.`);
  }
  
  implications.push('Traders should monitor related commodity spreads and regional arbitrage opportunities.');
  implications.push('Risk management strategies should account for volatility in current market conditions.');
  
  return implications;
}

function generateMultiArticleImplications(articles, trends) {
  const implications = [];
  
  if (trends.includes('Price Increase')) {
    implications.push('Upward price trends may present opportunities for long positions, but require careful risk assessment.');
  }
  if (trends.includes('Price Decrease')) {
    implications.push('Downward price trends suggest potential short opportunities, with attention to support levels.');
  }
  
  implications.push('Cross-commodity correlations should be monitored as they may indicate broader market shifts.');
  implications.push('Regional price differentials may create arbitrage opportunities for sophisticated traders.');
  
  return implications;
}

// Enhanced regenerate summary with better paraphrasing
export function regenerateSummary(items, query) {
  const original = summarize(items, query);
  
  // More sophisticated paraphrasing
  const paraphrases = {
    tldr: original.tldr
      .replace(/approved/g, "authorized")
      .replace(/increased/g, "rose")
      .replace(/decreased/g, "fell")
      .replace(/shows/g, "indicates")
      .replace(/suggests/g, "points to")
      .replace(/analysis/g, "assessment"),
    bullets: original.bullets.map(bullet => 
      bullet
        .replace(/shows/g, "indicates")
        .replace(/suggests/g, "points to")
        .replace(/important/g, "significant")
        .replace(/key/g, "critical")
    ),
    confidence: original.confidence,
    sourcesUsed: original.sourcesUsed,
    analysis: original.analysis
      .replace(/discusses/g, "examines")
      .replace(/shows/g, "demonstrates")
      .replace(/indicates/g, "suggests"),
    marketImplications: original.marketImplications.map(imp =>
      imp.replace(/should/g, "may want to").replace(/suggest/g, "indicate")
    ),
    relatedLinks: original.relatedLinks
  };
  
  return paraphrases;
}
