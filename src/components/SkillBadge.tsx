
import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  name: string;
  percentage: number;
  icon: React.ReactNode;
  className?: string;
}

export default function SkillBadge({
  name,
  percentage,
  icon,
  className,
}: SkillBadgeProps) {
  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="relative w-16 h-16 flex items-center justify-center mb-2">
        <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 100 100">
          <circle
            className="text-secondary stroke-current"
            strokeWidth="8"
            stroke="currentColor"
            fill="transparent"
            r="38"
            cx="50"
            cy="50"
          />
          <circle
            className="text-primary stroke-current"
            strokeWidth="8"
            strokeDasharray={`${(percentage / 100) * 239.26} 239.26`}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="38"
            cx="50"
            cy="50"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">{icon}</div>
      </div>
      <p className="text-sm font-medium">{name}</p>
      <p className="text-xs text-muted-foreground">{percentage}%</p>
    </div>
  );
}
