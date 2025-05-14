
import { cn } from "@/lib/utils";

interface TimelineItemProps {
  year: string;
  title: string;
  organization: string;
  className?: string;
}

export default function TimelineItem({
  year,
  title,
  organization,
  className,
}: TimelineItemProps) {
  return (
    <div className={cn("p-4 lg:p-6 rounded-lg bg-card border border-border/50 cursor-pointer hover:border-primary transition-all", className)}>
      <div className="text-sm font-medium text-primary">{year}</div>
      <h3 className="mt-2 text-lg font-bold">{title}</h3>
      <p className="text-muted-foreground text-sm">{organization}</p>
    </div>
  );
}
