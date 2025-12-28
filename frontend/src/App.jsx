import { useState, useEffect, useCallback } from 'react';
import { fetchArticles, fetchPreferences, fetchEvents } from './api';
import ArticleList from './components/ArticleList';
import ArticleDetail from './components/ArticleDetail';
import DebugPanel from './components/DebugPanel';

export default function App() {
  const [articles, setArticles] = useState([]);
  const [meta, setMeta] = useState(null);
  const [preferences, setPreferences] = useState(null);
  const [events, setEvents] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    try {
      const [articlesRes, prefsRes, eventsRes] = await Promise.all([
        fetchArticles(),
        fetchPreferences(),
        fetchEvents(10)
      ]);
      setArticles(articlesRes.articles);
      setMeta(articlesRes.meta);
      setPreferences(prefsRes);
      setEvents(eventsRes);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
  };

  const handleCloseArticle = async () => {
    setSelectedArticle(null);
    await loadData();
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="app">
      <main className="main-content">
        <header className="header">
          <h1>Smart Reading List</h1>
          <div className="header-meta">
            <span className={`meta-badge ${meta?.isExploring ? 'exploring' : 'exploiting'}`}>
              {meta?.isExploring ? '🎲 Exploring' : '📈 Exploiting'}
            </span>
            <span className="meta-badge">
              ⏰ {meta?.timeOfDay}
            </span>
            <span className="meta-badge">
              ε = {meta?.epsilon}
            </span>
          </div>
        </header>

        <ArticleList
          articles={articles}
          onArticleClick={handleArticleClick}
        />
      </main>

      <DebugPanel
        preferences={preferences}
        events={events}
      />

      {selectedArticle && (
        <ArticleDetail
          article={selectedArticle}
          onClose={handleCloseArticle}
        />
      )}
    </div>
  );
}

