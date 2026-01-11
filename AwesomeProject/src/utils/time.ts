export function relativeTimeFrom(now: number, earlier: number) {
  const diff = Math.floor((now - earlier) / 1000);
  if (diff < 60) return `${diff}s`;
  const mins = Math.floor(diff / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `${days}d`;
}

export function relativeTime(earlier: number) {
  return relativeTimeFrom(Date.now(), earlier);
}
