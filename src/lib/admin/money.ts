/** Rupees the Indian way: 125000 -> "₹1,25,000". */
export const inr = (n: number): string => "₹" + new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);

/** "2026-12-24" -> "24 Dec 2026". The day is read as a plain date, with no time zone shift. */
export const dayLabel = (d: string): string => new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
