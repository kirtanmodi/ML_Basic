import Fastify from "fastify";
import cors from "@fastify/cors";
import { articlesRoutes } from "./routes/articles.js";
import { eventsRoutes } from "./routes/events.js";
import { preferencesRoutes } from "./routes/preferences.js";

const fastify = Fastify({ logger: true });

await fastify.register(cors, {
  origin: true,
});

fastify.register(articlesRoutes, { prefix: "/articles" });
fastify.register(eventsRoutes);
fastify.register(preferencesRoutes, { prefix: "/preferences" });

fastify.get("/health", async () => ({ status: "ok" }));

try {
  await fastify.listen({ port: 3001, host: "0.0.0.0" });
  console.log("Backend running on http://localhost:3001");
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
