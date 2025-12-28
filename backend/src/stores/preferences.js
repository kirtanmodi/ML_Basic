import { config } from '../config.js';

const preferences = {
  category: {},
  length: {},
  timeOfDay: {}
};

config.categories.forEach(cat => preferences.category[cat] = 0);
config.lengths.forEach(len => preferences.length[len] = 0);
config.timeOfDayBuckets.forEach(bucket => preferences.timeOfDay[bucket] = 0);

export function getPreferences() {
  return { ...preferences };
}

export function updatePreference(feature, value, delta) {
  if (preferences[feature] && preferences[feature][value] !== undefined) {
    preferences[feature][value] += delta;
  }
}

export function getPreferenceScore(feature, value) {
  return preferences[feature]?.[value] || 0;
}

