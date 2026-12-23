import Link from "next/link";

export default function Denied() {
  return (
    <div className="adm-empty">
      <strong>You do not have access to this page.</strong>
      <p>Your role does not include it. Ask a super admin if you need it.</p>
      <div className="adm-row">
        <Link className="adm-btn" href="/admin">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
