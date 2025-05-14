
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: React.ReactNode;
  number: string;
  title: string;
  description: string;
  className?: string;
}

export default function ServiceCard({
  icon,
  number,
  title,
  description,
  className,
}: ServiceCardProps) {
  return (
    <Card className={cn("group p-6 h-full border border-border/50 bg-card/50 hover:bg-card transition-all duration-300", className)}>
      <div className="flex justify-between items-start">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary">
          {icon}
        </div>
        <span className="text-muted-foreground text-sm">{number}</span>
      </div>
      <h3 className="mt-4 text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-muted-foreground">{description}</p>
      <div className="mt-4 flex justify-end">
        <div className="p-2 rounded-full bg-primary/10 text-primary transform translate-y-0 group-hover:translate-y-1 transition-transform">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </div>
      </div>
    </Card>
  );
}
