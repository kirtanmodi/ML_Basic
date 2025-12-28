const API_BASE = '/api';

export async function fetchArticles() {
  const res = await fetch(`${API_BASE}/articles`);
  if (!res.ok) throw new Error('Failed to fetch articles');
  return res.json();
}

export async function fetchPreferences() {
  const res = await fetch(`${API_BASE}/preferences`);
  if (!res.ok) throw new Error('Failed to fetch preferences');
  return res.json();
}

export async function fetchEvents(limit = 10) {
  const res = await fetch(`${API_BASE}/events?limit=${limit}`);
  if (!res.ok) throw new Error('Failed to fetch events');
  return res.json();
}

export async function fetchConfig() {
  const res = await fetch(`${API_BASE}/articles/config`);
  if (!res.ok) throw new Error('Failed to fetch config');
  return res.json();
}

export async function logEvent(event) {
  const res = await fetch(`${API_BASE}/event`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(event)
  });
  if (!res.ok) throw new Error('Failed to log event');
  return res.json();
}

