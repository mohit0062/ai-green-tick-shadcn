import type { SubmissionRow } from "./store";

/** A cell that starts with = + - @ tab or CR is read as a formula by spreadsheets; a leading ' makes it text. */
export function csvCell(value: unknown, phone = false): string {
  let s = value === null || value === undefined ? "" : String(value);
  // A real phone number such as +91 98765 43210 is only digits, spaces and ( ) . - after the +, so it is not a formula and keeps no '.
  const plainPhone = phone && /^\+[\d\s().-]{4,30}$/.test(s);
  if (!plainPhone && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const HEAD = [
  "id", "created_at", "form", "stage", "name", "email", "phone", "consent", "owner", "follow_up_on", "deal_value_rupees", "notes", "campaign", "source",
  "first_utm_source", "first_utm_medium", "first_utm_campaign", "first_utm_term", "first_utm_content", "first_gclid", "first_fbclid", "first_landing", "first_referrer",
  "last_utm_source", "last_utm_medium", "last_utm_campaign", "last_utm_term", "last_utm_content", "last_gclid", "last_fbclid", "last_landing", "last_referrer",
  "fields",
];
const TOUCH = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "landing", "referrer"] as const;
const PHONE_COL = HEAD.indexOf("phone");

export function toCsv(rows: SubmissionRow[]): string {
  const lines = rows.map((r) =>
    [
      r.id, r.created_at, r.form, r.status, r.name, r.email, r.phone, r.consent ? "yes" : "no", r.owner_name ?? "", r.follow_up_on ?? "", r.deal_value ?? "", r.notes, r.campaign, r.source,
      ...TOUCH.map((k) => r.first_touch?.[k] ?? ""),
      ...TOUCH.map((k) => r.last_touch?.[k] ?? ""),
      r.data_json,
    ]
      .map((c, i) => csvCell(c, i === PHONE_COL))
      .join(","),
  );
  return [HEAD.join(","), ...lines].join("\r\n") + "\r\n";
}
