import { v4 as uuidv4 } from "uuid";
import { addEvent, getRecentEvents } from "../stores/events.js";
import { processEvent } from "../services/learning.js";
import { getArticleById } from "../stores/articles.js";

export async function eventsRoutes(fastify) {
  fastify.post("/event", async (request, reply) => {
    const { articleId, type, timeSpentMs, markedInteresting } = request.body;

    if (!articleId || !type) {
      return reply.status(400).send({ error: "articleId and type are required" });
    }

    const article = getArticleById(articleId);
    if (!article) {
      return reply.status(404).send({ error: "Article not found" });
    }

    const event = {
      id: uuidv4(),
      articleId,
      type,
      timeSpentMs: timeSpentMs || null,
      markedInteresting: markedInteresting || false,
      timestamp: new Date().toISOString(),
    };

    addEvent(event);

    if (type === "close_article") {
      const reward = processEvent(event, article);
      return { success: true, event, reward };
    }

    return { success: true, event };
  });

  fastify.get("/events", async (request, reply) => {
    const limit = parseInt(request.query.limit) || 10;
    return getRecentEvents(limit);
  });
}
