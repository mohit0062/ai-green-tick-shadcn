import type { SubmissionRow } from "./store";

/** A cell that starts with = + - @ tab or CR is read as a formula by spreadsheets; a leading ' makes it text. */
export function csvCell(value: unknown, phone = false): string {
  let s = value === null || value === undefined ? "" : String(value);
  // A real phone number such as +91 98765 43210 is only digits, spaces and ( ) . - after the +, so it is not a formula and keeps no '.
  const plainPhone = phone && /^\+[\d\s().-]{4,30}$/.test(s);
  if (!plainPhone && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCsv(rows: SubmissionRow[]): string {
  const head = ["id", "created_at", "form", "status", "name", "email", "phone", "consent", "fields"];
  const lines = rows.map((r) => [r.id, r.created_at, r.form, r.status, r.name, r.email, r.phone, r.consent ? "yes" : "no", r.data_json].map((c, i) => csvCell(c, i === 6)).join(","));
  return [head.join(","), ...lines].join("\r\n") + "\r\n";
}
