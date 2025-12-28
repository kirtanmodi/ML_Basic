import { useArticleTracking } from '../hooks/useArticleTracking';

export default function ArticleDetail({ article, onClose }) {
  const { timeSpent, markedInteresting, handleClose, toggleInteresting } = useArticleTracking(article.id);

  const formatTime = (ms) => {
    const seconds = Math.floor(ms / 1000);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCloseClick = async () => {
    await handleClose();
    onClose();
  };

  return (
    <div className="article-detail" onClick={handleCloseClick}>
      <div className="article-detail-content" onClick={e => e.stopPropagation()}>
        <div className="article-detail-header">
          <h2>{article.title}</h2>
          <button className="close-btn" onClick={handleCloseClick}>
            Close
          </button>
        </div>

        <div className="article-card-meta" style={{ marginBottom: '1rem' }}>
          <span className={`tag ${article.category}`}>{article.category}</span>
          <span className="tag">{article.length}</span>
        </div>

        <div className="article-detail-body">
          {article.content}
        </div>

        <div className="article-detail-footer">
          <div className="reading-timer">
            Reading time: {formatTime(timeSpent)}
          </div>
          <button
            className={`mark-interesting-btn ${markedInteresting ? 'marked' : ''}`}
            onClick={toggleInteresting}
          >
            {markedInteresting ? '★ Marked Interesting' : '☆ Mark Interesting'}
          </button>
        </div>
      </div>
    </div>
  );
}

