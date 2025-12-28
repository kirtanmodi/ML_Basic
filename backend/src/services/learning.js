import { config, getTimeOfDayBucket } from "../config.js";
import { updatePreference } from "../stores/preferences.js";

export function calculateReward(event, article) {
  let reward = 0;

  if (event.type === "close_article") {
    const threshold = config.readThresholds[article.length];
    const timeSpent = event.timeSpentMs || 0;

    if (timeSpent >= threshold) {
      reward += config.rewards.readFully;
    } else {
      reward += config.rewards.quickClose;
    }

    if (event.markedInteresting) {
      reward += config.rewards.markInteresting;
    }
  }

  return reward;
}

export function processEvent(event, article) {
  const reward = calculateReward(event, article);

  if (reward === 0) return { reward, updates: [] };

  const delta = config.learningRate * reward;
  const timeOfDay = getTimeOfDayBucket();

  updatePreference("category", article.category, delta);
  updatePreference("length", article.length, delta);
  updatePreference("timeOfDay", timeOfDay, delta);

  return {
    reward,
    updates: [
      { feature: "category", value: article.category, delta },
      { feature: "length", value: article.length, delta },
      { feature: "timeOfDay", value: timeOfDay, delta },
    ],
  };
}
