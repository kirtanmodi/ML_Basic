import { getPreferences } from "../stores/preferences.js";

export async function preferencesRoutes(fastify) {
  fastify.get("/", async () => {
    return getPreferences();
  });
}
