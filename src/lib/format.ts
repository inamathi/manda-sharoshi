/** 日時を日本時間の「2026年12月30日」とISO形式の日付に変換する */
export function formatDate(value: unknown): { label: string; iso: string } | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(date.getTime())) return null;
  const timeZone = "Asia/Tokyo";
  return {
    label: new Intl.DateTimeFormat("ja-JP", { timeZone, dateStyle: "long" }).format(date),
    iso: new Intl.DateTimeFormat("sv-SE", { timeZone }).format(date),
  };
}
