import { useState, useEffect } from 'react';
import { FiMic, FiSearch } from 'react-icons/fi';
import { FiStar } from 'react-icons/fi';
import dummyNews from '../data/dummy_news.json';
import { summarize, regenerateSummary } from '../utils/summarizer';
import { parseQuery } from '../utils/searchParser';
import { storage } from '../utils/storage';
import { Link } from 'react-router-dom';

const recommendedQueries = [
  {
    id: 'summarize-wti',
    title: "Summarize today's news for WTI crude",
    description: "Get the latest news and analysis for West Texas Intermediate Crude."
  },
  {
    id: 'lng-sentiment',
    title: "What is the market sentiment on LNG exports?",
    description: "Discover the overall feeling towards Liquefied Natural Gas exports."
  },
  {
    id: 'german-wind',
    title: "Show me my current highlights to German wind",
    description: "Access insights and reports on German wind energy developments."
  },
  {
    id: 'compare-brent-wti',
    title: "Compare Brent and WTI futures performance",
    description: "See a side-by-side comparison of key energy benchmarks."
  }
];

export default function AIHub() {
  const [searchQuery, setSearchQuery] = useState('');
  const [summary, setSummary] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]);
  const preferences = storage.getPreferences();

  useEffect(() => {
    // Initialize active filters display
    const filters = [];
    if (preferences.commodityType !== 'all') {
      filters.push(preferences.commodityType.replace('-', ' '));
    }
    if (preferences.geography !== 'all') {
      filters.push(preferences.geography.replace('-', ' '));
    }
    if (preferences.dateRange !== 'today') {
      filters.push(preferences.dateRange.replace('-', ' '));
    }
    setActiveFilters(filters);
  }, [preferences]);

  const handleSearch = async (query = searchQuery) => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    setSearchQuery(query);
    
    // Simulate processing delay and fetch real news if available
    setTimeout(async () => {
      try {
        // Combine dummy news with any fetched news for better results
        const matchedArticles = parseQuery(query, dummyNews);
        
        // Try to get real news articles that match the query
        const { fetchEnergyNews } = await import('../utils/newsService');
        const realNews = await fetchEnergyNews(5);
        
        // Merge real news with dummy news for search
        const allArticles = [
          ...matchedArticles,
          ...realNews.filter(article => 
            query.toLowerCase().split(' ').some(word => 
              article.title?.toLowerCase().includes(word) ||
              article.description?.toLowerCase().includes(word)
            )
          ).map(article => ({
            id: `real_${Date.now()}_${Math.random()}`,
            title: article.title,
            excerpt: article.description || '',
            body: article.description || '',
            timestamp: article.publishedAt || new Date().toISOString(),
            commodity: extractCommodity(article.title + ' ' + article.description),
            source: article.source?.name || 'News',
            region: extractRegion(article.title + ' ' + article.description),
            url: article.url
          }))
        ];
        
        const result = summarize(allArticles.length > 0 ? allArticles : matchedArticles, query);
        setSummary(result);
      } catch (error) {
        console.error('Error in search:', error);
        // Fallback to dummy news only
        const matchedArticles = parseQuery(query, dummyNews);
        const result = summarize(matchedArticles, query);
        setSummary(result);
      } finally {
        setIsLoading(false);
      }
    }, 800);
  };

  // Helper functions to extract commodity and region from news
  const extractCommodity = (text) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('crude') || lowerText.includes('oil') || lowerText.includes('wti') || lowerText.includes('brent')) {
      return 'Crude Oil';
    }
    if (lowerText.includes('gas') || lowerText.includes('lng') || lowerText.includes('natural gas')) {
      return 'Natural Gas';
    }
    if (lowerText.includes('electricity') || lowerText.includes('power') || lowerText.includes('wind') || lowerText.includes('solar')) {
      return 'Electricity';
    }
    if (lowerText.includes('carbon')) {
      return 'Carbon Credits';
    }
    return 'Energy';
  };

  const extractRegion = (text) => {
    if (text.includes('Europe') || text.includes('EU') || text.includes('European')) {
      return 'Europe';
    }
    if (text.includes('North America') || text.includes('US') || text.includes('United States')) {
      return 'North America';
    }
    if (text.includes('Asia') || text.includes('China') || text.includes('Japan')) {
      return 'Asia';
    }
    if (text.includes('Germany')) {
      return 'Germany';
    }
    return 'Global';
  };

  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice search is not supported in your browser. Please use Chrome or Edge.');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      handleSearch(transcript);
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      if (event.error === 'no-speech') {
        alert('No speech detected. Please try again.');
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
    } catch (error) {
      console.error('Error starting speech recognition:', error);
      setIsListening(false);
    }
  };

  const handleQueryClick = (query) => {
    setSearchQuery(query.title);
    handleSearch(query.title);
  };

  const handleRegenerate = async () => {
    if (!summary) return;
    
    try {
      const matchedArticles = parseQuery(searchQuery, dummyNews);
      
      // Try to get real news articles
      const { fetchEnergyNews } = await import('../utils/newsService');
      const realNews = await fetchEnergyNews(5);
      
      const allArticles = [
        ...matchedArticles,
        ...realNews.filter(article => 
          searchQuery.toLowerCase().split(' ').some(word => 
            article.title?.toLowerCase().includes(word) ||
            article.description?.toLowerCase().includes(word)
          )
        ).map(article => ({
          id: `real_${Date.now()}_${Math.random()}`,
          title: article.title,
          excerpt: article.description || '',
          body: article.description || '',
          timestamp: article.publishedAt || new Date().toISOString(),
          commodity: extractCommodity(article.title + ' ' + article.description),
          source: article.source?.name || 'News',
          region: extractRegion(article.title + ' ' + article.description),
          url: article.url
        }))
      ];
      
      const newSummary = regenerateSummary(allArticles.length > 0 ? allArticles : matchedArticles, searchQuery);
      setSummary(newSummary);
    } catch (error) {
      console.error('Error regenerating summary:', error);
      const matchedArticles = parseQuery(searchQuery, dummyNews);
      const newSummary = regenerateSummary(matchedArticles, searchQuery);
      setSummary(newSummary);
    }
  };

  const removeFilter = (filter) => {
    // This would update preferences, simplified for demo
    console.log('Remove filter:', filter);
  };

  return (
    <div className="max-w-6xl">
      {/* Welcome Header */}
      <div className="mb-10">
        <div className="mb-4">
          <FiStar className="w-6 h-6 text-accent-blue" />
        </div>
        <h1 className="text-4xl font-bold text-text-primary mb-4 tracking-tight">
          Welcome to the AI Hub for Energy Traders
        </h1>
        <p className="text-base text-text-secondary max-w-3xl leading-relaxed">
          Ask me anything about market data, news, or reports. Try one of the examples below to get started.
        </p>
      </div>

      {/* Recommended Query Cards */}
      <div className="grid grid-cols-2 gap-5 mb-8">
        {recommendedQueries.map((query) => (
          <button
            key={query.id}
            onClick={() => handleQueryClick(query)}
            className="bg-bg-secondary border border-border-color rounded-xl p-6 text-left hover:border-accent-blue hover:bg-bg-tertiary transition-all hover:-translate-y-0.5"
          >
            <h3 className="text-base font-semibold text-text-primary mb-2 leading-snug">
              {query.title}
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              {query.description}
            </p>
          </button>
        ))}
      </div>

      {/* Active Filters Chips */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {activeFilters.map((filter, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 px-3 py-1.5 bg-bg-secondary border border-border-color rounded-lg text-sm text-text-secondary"
            >
              <span>{filter}</span>
              <button
                onClick={() => removeFilter(filter)}
                className="text-text-tertiary hover:text-text-primary"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Search Bar */}
      <div className="mb-8">
        <div className="flex items-center gap-3 bg-bg-secondary border border-border-color rounded-xl px-5 py-4 focus-within:border-accent-blue focus-within:ring-2 focus-within:ring-accent-blue/10 transition-all">
          <FiSearch className="w-5 h-5 text-text-tertiary flex-shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Ask anything or search for reports, news, articles..."
            className="flex-1 bg-transparent border-none outline-none text-base text-text-primary placeholder:text-text-tertiary"
          />
          <button
            onClick={handleVoiceSearch}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${
              isListening
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-accent-blue text-white hover:bg-accent-blue-hover'
            }`}
            title="Voice search"
          >
            <FiMic className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* AI Summary Section */}
      <div className="bg-bg-secondary border border-border-color rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">AI Summary</h2>
          {summary && (
            <button
              onClick={handleRegenerate}
              className="text-sm text-accent-blue hover:text-accent-blue-hover transition-colors"
            >
              Regenerate Summary
            </button>
          )}
        </div>
        <div className="min-h-[100px]">
          {isLoading ? (
            <p className="text-sm text-text-secondary animate-pulse">
              Processing your query... Analyzing market data, reports, and news sources.
            </p>
          ) : summary ? (
            <div className="space-y-6">
              {/* TL;DR Section */}
              <div>
                <h3 className="text-base font-semibold text-text-primary mb-2">Executive Summary</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{summary.tldr}</p>
              </div>

              {/* Key Points */}
              {summary.bullets.length > 0 && (
                <div>
                  <h3 className="text-base font-semibold text-text-primary mb-2">Key Insights</h3>
                  <ul className="list-disc list-inside space-y-2 text-sm text-text-secondary">
                    {summary.bullets.map((bullet, idx) => (
                      <li key={idx} className="leading-relaxed">{bullet}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Market Analysis */}
              {summary.analysis && (
                <div>
                  <h3 className="text-base font-semibold text-text-primary mb-2">Market Analysis</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{summary.analysis}</p>
                </div>
              )}

              {/* Market Implications */}
              {summary.marketImplications && summary.marketImplications.length > 0 && (
                <div>
                  <h3 className="text-base font-semibold text-text-primary mb-2">Trading Implications</h3>
                  <ul className="list-disc list-inside space-y-2 text-sm text-text-secondary">
                    {summary.marketImplications.map((implication, idx) => (
                      <li key={idx} className="leading-relaxed">{implication}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Metadata */}
              <div className="flex items-center gap-4 pt-2 border-t border-border-color">
                <div>
                  <span className="text-xs text-text-tertiary">Confidence: </span>
                  <span className={`text-xs font-medium ${
                    summary.confidence === 'High' ? 'text-green-400' :
                    summary.confidence === 'Medium' ? 'text-yellow-400' : 'text-text-secondary'
                  }`}>
                    {summary.confidence}
                  </span>
                </div>
                {summary.sourcesUsed.length > 0 && (
                  <div>
                    <span className="text-xs text-text-tertiary">Sources: </span>
                    <span className="text-xs text-text-secondary">
                      {summary.sourcesUsed.length} article{summary.sourcesUsed.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                )}
              </div>

              {/* Related Links */}
              {summary.relatedLinks && summary.relatedLinks.length > 0 && (
                <div className="pt-2 border-t border-border-color">
                  <h4 className="text-sm font-medium text-text-primary mb-3">Detailed Resources</h4>
                  <div className="space-y-2">
                    {summary.relatedLinks.map((link, idx) => {
                      if (link.url?.startsWith('http')) {
                        return (
                          <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm text-accent-blue hover:text-accent-blue-hover transition-colors"
                          >
                            <span>→ {link.text}</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        );
                      } else {
                        return (
                          <Link
                            key={idx}
                            to={link.url || '#'}
                            className="block text-sm text-accent-blue hover:text-accent-blue-hover transition-colors"
                          >
                            → {link.text}
                          </Link>
                        );
                      }
                    })}
                  </div>
                </div>
              )}

              {/* Related Articles (fallback) */}
              {(!summary.relatedLinks || summary.relatedLinks.length === 0) && summary.sourcesUsed.length > 0 && (
                <div className="pt-2 border-t border-border-color">
                  <h4 className="text-sm font-medium text-text-primary mb-2">Related Articles</h4>
                  <div className="space-y-2">
                    {summary.sourcesUsed.slice(0, 3).map((title, idx) => {
                      const article = dummyNews.find(a => a.title === title);
                      if (!article) return null;
                      return (
                        <Link
                          key={idx}
                          to={`/article/${article.id}`}
                          className="block text-sm text-accent-blue hover:text-accent-blue-hover transition-colors"
                        >
                          → {title}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-text-secondary leading-relaxed">
              Awaiting query... The AI-generated TLDR and key insights will appear here once you ask a question or perform a search.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

