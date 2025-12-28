import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const articlesPath = join(__dirname, "../data/articles.json");
const articlesData = JSON.parse(readFileSync(articlesPath, "utf-8"));

const articles = new Map();
articlesData.forEach((article) => articles.set(article.id, article));

export function getAllArticles() {
  return Array.from(articles.values());
}

export function getArticleById(id) {
  return articles.get(id) || null;
}
