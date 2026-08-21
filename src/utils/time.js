export function secondsAgoFromTimestamp(timestamp) {
  if (timestamp == null || timestamp === '') return null;
  const n = typeof timestamp === 'string' ? Number(timestamp) : timestamp;
  if (!Number.isFinite(n)) return null;

  // Heuristic: timestamp may be seconds or milliseconds.
  const isSeconds = n < 10_000_000_000;
  const ms = isSeconds ? n * 1000 : n;
  const ageMs = Date.now() - ms;
  return ageMs / 1000;
}

export function safeTimestampToLocale(value) {
  if (value == null || value === '') return '—';
  const n = typeof value === 'string' ? Number(value) : value;
  if (!Number.isFinite(n)) return '—';
  const isSeconds = n < 10_000_000_000;
  const ms = isSeconds ? n * 1000 : n;
  const d = new Date(ms);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleString();
}

export function toIsoNow() {
  return new Date().toISOString();
}

