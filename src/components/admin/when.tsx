"use client";

/** "Today, 6:32 PM", "Yesterday, 6:32 PM" or "23 Dec, 6:32 PM". Computed in the visitor's own time zone. */
export function formatWhen(iso: string | null | undefined, now = new Date()): string {
  if (!iso) return "Never";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Unknown";
  const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const day = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diff = Math.round((day(now) - day(d)) / 86_400_000);
  if (diff === 0) return `Today, ${time}`;
  if (diff === 1) return `Yesterday, ${time}`;
  const date = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", ...(d.getFullYear() !== now.getFullYear() ? { year: "numeric" } : {}) });
  return `${date}, ${time}`;
}

export function When({ iso }: { iso: string | null | undefined }) {
  // The server and the browser can be in different time zones, so the text is allowed to differ on first paint.
  return (
    <time dateTime={iso ?? undefined} suppressHydrationWarning>
      {formatWhen(iso)}
    </time>
  );
}
