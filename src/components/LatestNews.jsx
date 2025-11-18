import { useState, useEffect } from 'react';
import { FiExternalLink, FiRefreshCw } from 'react-icons/fi';
import { fetchEnergyNews } from '../utils/newsService';

export default function LatestNews() {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const articles = await fetchEnergyNews(6);
      setNews(articles);
    } catch (err) {
      setError('Failed to load news. Please try again.');
      console.error('Error loading news:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-text-primary">Latest Energy News</h2>
        </div>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-bg-tertiary rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-bg-tertiary rounded w-full mb-1"></div>
              <div className="h-3 bg-bg-tertiary rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Latest Energy News</h2>
          <button
            onClick={loadNews}
            className="text-sm text-accent-blue hover:text-accent-blue-hover transition-colors"
          >
            Retry
          </button>
        </div>
        <p className="text-sm text-text-secondary">{error}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-text-primary">Latest Energy News</h2>
        <button
          onClick={loadNews}
          className="flex items-center gap-2 text-sm text-accent-blue hover:text-accent-blue-hover transition-colors"
          title="Refresh news"
        >
          <FiRefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>
      
      <div className="space-y-5">
        {news.map((article, idx) => (
          <div
            key={idx}
            className="border-b border-border-color last:border-0 pb-5 last:pb-0"
          >
            <div className="flex flex-col gap-3">
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-text-primary mb-2 leading-snug hover:text-accent-blue transition-colors">
                  {article.title}
                </h3>
                {article.description && (
                  <p className="text-xs text-text-secondary mb-3 leading-relaxed line-clamp-3">
                    {article.description}
                  </p>
                )}
                <div className="flex items-center gap-2 flex-wrap text-xs text-text-tertiary mb-2">
                  {article.source?.name && (
                    <span className="px-2 py-0.5 bg-bg-tertiary rounded text-xs">
                      {article.source.name}
                    </span>
                  )}
                  {article.publishedAt && (
                    <span className="text-xs">{formatDate(article.publishedAt)}</span>
                  )}
                </div>
              </div>
              {article.url && (
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-accent-blue hover:text-accent-blue-hover transition-colors w-fit"
                  title="Read full article"
                >
                  <span>Read full article</span>
                  <FiExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {news.length === 0 && (
        <p className="text-sm text-text-secondary text-center py-4">
          No news articles available at the moment.
        </p>
      )}
    </div>
  );
}

