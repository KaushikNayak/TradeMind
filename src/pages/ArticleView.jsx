import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import dummyNews from '../data/dummy_news.json';
import { summarize } from '../utils/summarizer';
import { storage } from '../utils/storage';

export default function ArticleView() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [summary, setSummary] = useState(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  useEffect(() => {
    const found = dummyNews.find(a => a.id === parseInt(id));
    if (found) {
      setArticle(found);
      // Track as recently viewed
      storage.addRecentlyViewed(found.id);
    }
  }, [id]);

  const handleSummarize = () => {
    if (!article) return;
    setIsSummarizing(true);
    
    setTimeout(() => {
      const result = summarize([article], article.title);
      setSummary(result);
      setIsSummarizing(false);
    }, 800);
  };

  if (!article) {
    return (
      <div className="max-w-4xl">
        <Link
          to="/ai-hub"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-6 transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to AI Hub
        </Link>
        <p className="text-text-secondary">Article not found.</p>
      </div>
    );
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-4xl">
      <Link
        to="/ai-hub"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-6 transition-colors"
      >
        <FiArrowLeft className="w-4 h-4" />
        Back to AI Hub
      </Link>

      <article className="bg-bg-secondary border border-border-color rounded-xl p-8">
        {/* Article Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-bg-tertiary border border-border-color rounded-lg text-xs font-medium text-text-secondary">
              {article.commodity}
            </span>
            <span className="px-3 py-1 bg-bg-tertiary border border-border-color rounded-lg text-xs font-medium text-text-secondary">
              {article.region}
            </span>
            <span className="px-3 py-1 bg-bg-tertiary border border-border-color rounded-lg text-xs font-medium text-text-secondary">
              {article.source}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-text-primary mb-4 tracking-tight">
            {article.title}
          </h1>
          <p className="text-sm text-text-tertiary">{formatDate(article.timestamp)}</p>
        </div>

        {/* Article Excerpt */}
        <div className="mb-6">
          <p className="text-base text-text-secondary leading-relaxed italic border-l-4 border-accent-blue pl-4">
            {article.excerpt}
          </p>
        </div>

        {/* Article Body */}
        <div className="mb-8">
          <p className="text-base text-text-secondary leading-relaxed whitespace-pre-wrap">
            {article.body}
          </p>
        </div>

        {/* Summarize Button */}
        <div className="pt-6 border-t border-border-color">
          <button
            onClick={handleSummarize}
            disabled={isSummarizing}
            className="px-6 py-3 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSummarizing ? 'Summarizing...' : 'Summarize Article'}
          </button>
        </div>

        {/* Summary Display */}
        {summary && (
          <div className="mt-6 pt-6 border-t border-border-color">
            <h2 className="text-lg font-semibold text-text-primary mb-4">AI Summary</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-semibold text-text-primary mb-2">TL;DR</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{summary.tldr}</p>
              </div>
              {summary.bullets.length > 0 && (
                <div>
                  <h3 className="text-base font-semibold text-text-primary mb-2">Key Points</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-text-secondary">
                    {summary.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex items-center gap-4 pt-2">
                <div>
                  <span className="text-xs text-text-tertiary">Confidence: </span>
                  <span className={`text-xs font-medium ${
                    summary.confidence === 'High' ? 'text-green-400' :
                    summary.confidence === 'Medium' ? 'text-yellow-400' : 'text-text-secondary'
                  }`}>
                    {summary.confidence}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

