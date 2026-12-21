import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

/*
 * shadcn components wearing the original sastik-frontend styles.
 * The original theme CSS (*.legacy.css) is unlayered, so it wins on every
 * property it sets; these resets only remove shadcn defaults it doesn't set.
 */

/** shadcn Badge → original `.api-eyebrow` label. */
export function Eyebrow({ className, ...props }: React.ComponentProps<typeof Badge>) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "h-auto w-auto shrink rounded-none border-0 bg-transparent px-0 py-0 text-[length:inherit] leading-[inherit] text-inherit whitespace-normal",
        className
      )}
      {...props}
    />
  );
}

/** shadcn Card → original `*-card` article. */
export function LegacyCard({ className, ...props }: React.ComponentProps<typeof Card>) {
  return (
    <Card
      className={cn(
        "block flex-row gap-0 overflow-visible rounded-none bg-transparent py-0 text-[length:inherit] text-inherit ring-0",
        className
      )}
      {...props}
    />
  );
}

const FIELD_RESET =
  "inline-block h-auto w-auto min-w-0 rounded-none border-0 bg-transparent px-0 py-0 text-[length:inherit] leading-[inherit] shadow-none md:text-[length:inherit] focus-visible:ring-0";

/** shadcn Input → original form field (styled by the page's form CSS). */
export function LegacyInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return <Input className={cn(FIELD_RESET, className)} {...props} />;
}

/** shadcn Textarea → original form textarea. */
export function LegacyTextarea({ className, ...props }: React.ComponentProps<typeof Textarea>) {
  return <Textarea className={cn(FIELD_RESET, "field-sizing-fixed", className)} {...props} />;
}
