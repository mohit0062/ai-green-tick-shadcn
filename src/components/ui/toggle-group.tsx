import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"

// A row of choices (status, form, view). Items can be links, so a choice can live in the URL.
// Set `pressed` on the current item. Use `render={<Link href=... />}` for a link.

function ToggleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="toggle-group"
      className={cn("inline-flex flex-wrap items-center gap-1 rounded-lg bg-muted p-1", className)}
      {...props}
    />
  )
}

function ToggleGroupItem({
  className,
  pressed = false,
  render,
  ...props
}: useRender.ComponentProps<"button"> & { pressed?: boolean }) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        "aria-pressed": render ? undefined : pressed,
        "aria-current": render && pressed ? "true" : undefined,
        ...(pressed ? ({ "data-pressed": "" } as object) : {}),
        className: cn(
          "inline-flex h-7 items-center justify-center gap-1.5 rounded-md px-2.5 text-sm font-medium whitespace-nowrap text-muted-foreground no-underline outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-pressed:bg-background data-pressed:text-foreground data-pressed:shadow-sm",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "toggle-group-item" },
  })
}

export { ToggleGroup, ToggleGroupItem }
