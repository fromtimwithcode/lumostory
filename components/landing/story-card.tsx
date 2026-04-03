import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface StoryCardProps {
  title: string;
  description: string;
  ageRange: string;
  category: string;
  duration: string;
  gradient: string;
}

export function StoryCard({
  title,
  description,
  ageRange,
  category,
  duration,
  gradient,
}: StoryCardProps) {
  return (
    <Card className="group cursor-pointer overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg border-border/50">
      <div
        className={`aspect-[3/2] ${gradient} flex items-center justify-center`}
      >
        <span className="text-4xl opacity-60">{category}</span>
      </div>
      <CardContent className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <Badge
            variant="secondary"
            className="bg-lumo-mint/30 text-foreground/70 text-xs"
          >
            Ages {ageRange}
          </Badge>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <HugeiconsIcon icon={Clock01Icon} className="size-3" />
            {duration}
          </span>
        </div>
        <h3 className="font-bold text-lg leading-snug group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
