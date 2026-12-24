import type { ReactNode } from "react";

/** Title of every admin screen, with one short line saying what the screen is for, and optional buttons on the right. */
export function PageHeader({ title, description, actions }: { title: string; description: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="m-0 font-heading text-2xl leading-tight font-bold text-foreground">{title}</h1>
        <p className="m-0 max-w-2xl text-sm text-muted-foreground">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}
