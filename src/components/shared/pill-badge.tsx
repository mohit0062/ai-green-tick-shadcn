import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PillBadgeProps {
  children: React.ReactNode;
  variant?: "teal" | "forest" | "action";
  icon?: React.ReactNode;
  className?: string;
}

export function PillBadge({
  children,
  variant = "teal",
  icon,
  className,
}: PillBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider",
        variant === "teal" &&
          "bg-[#047857]/10 text-[#047857] border-[#047857]/25",
        variant === "forest" &&
          "bg-[#059669]/10 text-[#059669] border-[#059669]/25",
        variant === "action" &&
          "bg-[#10b981]/15 text-[#10b981] border-[#10b981]/35",
        className
      )}
    >
      {icon}
      {children}
    </Badge>
  );
}
