import { getAllArticles } from "../stores/articles.js";
import { getPreferenceScore } from "../stores/preferences.js";
import { config, getTimeOfDayBucket } from "../config.js";

export function calculateArticleScore(article) {
  const timeOfDay = getTimeOfDayBucket();

  const categoryScore = getPreferenceScore("category", article.category);
  const lengthScore = getPreferenceScore("length", article.length);
  const timeOfDayScore = getPreferenceScore("timeOfDay", timeOfDay);

  const totalScore = categoryScore + lengthScore + timeOfDayScore;

  return {
    totalScore,
    breakdown: {
      category: { value: article.category, score: categoryScore },
      length: { value: article.length, score: lengthScore },
      timeOfDay: { value: timeOfDay, score: timeOfDayScore },
    },
  };
}

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getRankedArticles() {
  const articles = getAllArticles();
  const isExploring = Math.random() < config.epsilon;

  const scoredArticles = articles.map((article) => {
    const { totalScore, breakdown } = calculateArticleScore(article);
    return {
      ...article,
      score: totalScore,
      scoreBreakdown: breakdown,
    };
  });

  let rankedArticles;
  if (isExploring) {
    rankedArticles = shuffleArray(scoredArticles);
  } else {
    rankedArticles = scoredArticles.sort((a, b) => b.score - a.score);
  }

  return {
    articles: rankedArticles,
    meta: {
      isExploring,
      timeOfDay: getTimeOfDayBucket(),
      epsilon: config.epsilon,
    },
  };
}
