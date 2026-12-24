"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2Icon, UndoIcon } from "lucide-react";
import { errText, useAdmin, useApi } from "./client";
import { Button } from "@/components/ui/button";

/** Trash and restore buttons for one row of the list. Asks before moving to the trash. */
export function PostRowActions({ id, title, trashed }: { id: number; title: string; trashed: boolean }) {
  const api = useApi();
  const router = useRouter();
  const { permissions } = useAdmin();
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  if (!permissions.includes("posts.delete")) return null;

  async function run() {
    if (!trashed && !confirm(`Move "${title}" to the trash? It leaves your site. You can restore it from the trash.`)) return;
    setBusy(true);
    const r = trashed ? await api(`/api/admin/posts/${id}/restore`, "POST") : await api(`/api/admin/posts/${id}`, "DELETE");
    setBusy(false);
    if (!r.ok) return setErr(errText(r));
    setErr("");
    router.refresh();
  }

  return (
    <>
      <Button type="button" variant={trashed ? "outline" : "ghost"} disabled={busy} onClick={run} aria-label={`${trashed ? "Restore" : "Move to the trash"}: ${title}`}>
        {trashed ? <UndoIcon data-icon="inline-start" /> : <Trash2Icon data-icon="inline-start" />}
        {trashed ? "Restore" : "Trash"}
      </Button>
      {err && (
        <span role="alert" className="block text-xs text-destructive">
          {err}
        </span>
      )}
    </>
  );
}
