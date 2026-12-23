import { headers } from "next/headers";
import { requirePageSession } from "@/lib/server/page";
import { codeEditorGate, listCodeFiles } from "@/lib/server/code/service";
import { CodeEditor } from "./code-editor";
import "./code.css";

export default async function CodePage() {
  const s = await requirePageSession("code.edit");
  const gate = codeEditorGate(s.user, (await headers()).get("host"));
  return (
    <>
      <h1>Code editor</h1>
      {gate.on ? (
        <>
          <div className="adm-msg err" role="note">
            Local use only. This edits real files on this computer. It protects against mistakes, not against a super admin. Never turn it on for a deployed site.
          </div>
          <CodeEditor files={await listCodeFiles()} />
        </>
      ) : (
        <div className="adm-card">
          <p>{gate.reason}</p>
        </div>
      )}
    </>
  );
}
