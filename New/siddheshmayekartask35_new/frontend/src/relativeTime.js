const formatter = new Intl.RelativeTimeFormat("en", { numeric: "always" });
const units = [
  ["year", 365 * 86400],
  ["month", 30 * 86400],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];

export function formatRelativeTime(value, now) {
  const elapsed = Math.max(0, Math.floor((now - new Date(value).getTime()) / 1000));
  const unit = units.find(([, seconds]) => elapsed >= seconds);
  if (!unit) return "Just now";

  const [name, seconds] = unit;
  return formatter.format(-Math.floor(elapsed / seconds), name);
}
