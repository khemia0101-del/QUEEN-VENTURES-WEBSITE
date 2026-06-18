import { Info } from "lucide-react";
import { PROGRAM_DISCLAIMER } from "@/const";
import { cn } from "@/lib/utils";

/**
 * Standard disclaimer shown wherever stipends, apprenticeships, micro-grants,
 * job placement, or other program benefits are mentioned. Keeps the site
 * compliant by making clear that benefits are not guaranteed.
 */
export function ProgramDisclaimer({ className }: { className?: string }) {
  return (
    <p
      role="note"
      className={cn(
        "flex items-start gap-2 rounded-lg border border-border bg-muted/50 p-4 text-sm text-muted-foreground",
        className,
      )}
    >
      <Info className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
      <span>{PROGRAM_DISCLAIMER}</span>
    </p>
  );
}
