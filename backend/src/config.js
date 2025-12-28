export const config = {
  learningRate: 0.1,
  epsilon: 0.1,
  readThresholds: {
    short: 30000,
    medium: 60000,
    long: 120000,
  },
  rewards: {
    readFully: 2,
    quickClose: -1,
    markInteresting: 3,
  },
  categories: ["tech", "finance", "health", "science", "lifestyle"],
  lengths: ["short", "medium", "long"],
  timeOfDayBuckets: ["morning", "afternoon", "night"],
};

export function getTimeOfDayBucket() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  return "night";
}
