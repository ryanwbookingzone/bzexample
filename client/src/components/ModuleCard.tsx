import { LucideIcon } from "lucide-react";
import { toast } from "sonner";

interface ModuleCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  iconColor?: string;
  href?: string;
}

export default function ModuleCard({
  icon: Icon,
  title,
  description,
  iconColor = "text-primary",
  href,
}: ModuleCardProps) {
  const handleClick = () => {
    if (href) {
      window.open(href, "_blank");
    } else {
      toast("Feature coming soon", {
        description: `${title} module will be available in the next release.`,
      });
    }
  };

  return (
    <button
      onClick={handleClick}
      className="module-card text-left w-full group"
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary ${iconColor}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
      </div>
    </button>
  );
}
