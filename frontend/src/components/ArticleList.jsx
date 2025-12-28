import ArticleCard from './ArticleCard';

export default function ArticleList({ articles, onArticleClick }) {
  if (!articles.length) {
    return <div className="loading">No articles available</div>;
  }

  return (
    <div className="article-list">
      {articles.map((article, index) => (
        <ArticleCard
          key={article.id}
          article={article}
          rank={index + 1}
          onClick={() => onArticleClick(article)}
        />
      ))}
    </div>
  );
}

