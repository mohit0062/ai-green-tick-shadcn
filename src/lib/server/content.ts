import "server-only";
import { revalidateTag } from "next/cache";
import { getStore, type AuditHook } from "./store";
import { audit, diffSummary } from "./audit";
import type { SessionUser } from "./auth";
import { badRequest, notFound } from "./errors";
import { getSectionDef, SECTIONS } from "@/cms/registry";
import { sectionSchema } from "@/lib/cms/schema";
import { sectionTag } from "@/lib/cms/get-section";
import { validate } from "@/lib/validate";

const KEY_RE = /^[a-z0-9][a-z0-9._-]{0,63}$/;

export function defFor(key: string) {
  const d = KEY_RE.test(key) ? getSectionDef(key) : undefined;
  if (!d) throw notFound("Unknown section.");
  return d;
}

const hook =
  (user: SessionUser, ip: string, key: string): AuditHook =>
  (a, db) =>
    audit(
      { user, ip, action: a.action, targetType: "section", targetId: key, summary: `${key}: ${a.summary} (${diffSummary(a.before, a.after)})`, before: a.before, after: a.after },
      db,
    );

const refresh = (key: string) => revalidateTag(sectionTag(key), { expire: 0 });

export async function listSectionsAdmin() {
  const stored = new Map((await getStore().listSections()).map((r) => [r.key, r]));
  return SECTIONS.map((d) => {
    const r = stored.get(d.key);
    return {
      key: d.key,
      label: d.label,
      page: d.page,
      hasDraft: r?.draft != null,
      published: r?.published != null,
      publishedAt: r?.publishedAt ?? null,
      draftUpdatedAt: r?.draftUpdatedAt ?? null,
    };
  });
}

export async function getSectionAdmin(key: string) {
  const d = defFor(key);
  const r = await getStore().getSection(key);
  return { key, label: d.label, page: d.page, fields: d.fields, defaults: d.defaults, draft: r?.draft ?? null, published: r?.published ?? null, publishedVersion: r?.publishedVersion ?? null, publishedAt: r?.publishedAt ?? null, draftUpdatedAt: r?.draftUpdatedAt ?? null };
}

export async function saveDraft(user: SessionUser, ip: string, key: string, content: unknown) {
  const d = defFor(key);
  const r = validate(sectionSchema(d.fields), content);
  if (!r.ok) throw badRequest("Content is invalid.", r.errors);
  await getStore().saveDraft(key, r.value, user, hook(user, ip, key));
  return getSectionAdmin(key);
}

export async function publish(user: SessionUser, ip: string, key: string, note: string) {
  defFor(key);
  const out = await getStore().publish(key, user, note, hook(user, ip, key));
  refresh(key);
  return out.version;
}

export async function rollback(user: SessionUser, ip: string, key: string, versionId: number) {
  defFor(key);
  const out = await getStore().rollback(key, versionId, user, hook(user, ip, key));
  refresh(key);
  return out.version;
}

export async function removeSection(user: SessionUser, ip: string, key: string) {
  defFor(key);
  await getStore().deleteSection(key, user, hook(user, ip, key));
  refresh(key);
}

export async function listVersions(key: string) {
  defFor(key);
  return getStore().listVersions(key);
}
