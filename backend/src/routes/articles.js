import { getRankedArticles } from "../services/ranking.js";
import { config } from "../config.js";

export async function articlesRoutes(fastify) {
  fastify.get("/", async (request, reply) => {
    const ranked = getRankedArticles();
    return ranked;
  });

  fastify.get("/config", async () => {
    return {
      learningRate: config.learningRate,
      epsilon: config.epsilon,
      readThresholds: config.readThresholds,
      rewards: config.rewards,
    };
  });
}
