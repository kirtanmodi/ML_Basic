export default function ArticleCard({ article, rank, onClick }) {
  const { title, category, length, score, scoreBreakdown } = article;

  const formatScore = (val) => {
    if (val === 0) return '0.00';
    return val > 0 ? `+${val.toFixed(2)}` : val.toFixed(2);
  };

  return (
    <div className="article-card" onClick={onClick}>
      <div className="article-card-content">
        <h3>#{rank} {title}</h3>
        <div className="article-card-meta">
          <span className={`tag ${category}`}>{category}</span>
          <span className="tag">{length}</span>
        </div>
        {scoreBreakdown && (
          <div className="score-breakdown">
            cat: {formatScore(scoreBreakdown.category.score)} |
            len: {formatScore(scoreBreakdown.length.score)} |
            time: {formatScore(scoreBreakdown.timeOfDay.score)}
          </div>
        )}
      </div>
      <div className="article-card-score">
        <span className="score-value">{formatScore(score)}</span>
        <span>score</span>
      </div>
    </div>
  );
}

