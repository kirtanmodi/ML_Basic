const events = [];

export function addEvent(event) {
  events.push(event);
}

export function getRecentEvents(limit = 10) {
  return events.slice(-limit).reverse();
}

export function getAllEvents() {
  return [...events];
}
