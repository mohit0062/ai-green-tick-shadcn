import { headers } from "next/headers";
import { TriangleAlertIcon } from "lucide-react";
import { requirePageSession } from "@/lib/server/page";
import { codeEditorGate, listCodeFiles } from "@/lib/server/code/service";
import { CodeEditor } from "./code-editor";
import { PageHeader } from "@/components/admin/page-header";
import { Alert, AlertDescription } from "@/components/ui/alert";
import "./code.css";

export default async function CodePage() {
  const s = await requirePageSession("code.edit");
  const gate = codeEditorGate(s.user, (await headers()).get("host"));
  return (
    <>
      <PageHeader title="Code editor" description="For developers only. Change the site's files directly." />
      {gate.on ? (
        <div className="flex flex-col gap-4">
          <Alert variant="destructive" role="note">
            <TriangleAlertIcon />
            <AlertDescription>Local use only. This edits real files on this computer. It protects against mistakes, not against a super admin. Never turn it on for a deployed site.</AlertDescription>
          </Alert>
          <CodeEditor files={await listCodeFiles()} />
        </div>
      ) : (
        <Alert>
          <AlertDescription>{gate.reason}</AlertDescription>
        </Alert>
      )}
    </>
  );
}
