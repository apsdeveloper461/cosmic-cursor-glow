
import { cn } from "@/lib/utils";

interface StatBadgeProps {
  number: string;
  label: string;
  className?: string;
}

export default function StatBadge({
  number,
  label,
  className,
}: StatBadgeProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center", className)}>
      <span className="text-3xl md:text-4xl font-bold">{number}</span>
      <span className="text-xs md:text-sm text-muted-foreground mt-1">{label}</span>
    </div>
  );
}
