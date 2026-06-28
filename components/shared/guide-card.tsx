import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function GuideCard({
  href,
  title,
  description,
  icon: Icon,
  badge,
  badgeTone = "default",
  meta,
  className,
}: {
  href: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  badge?: string;
  badgeTone?: "default" | "success" | "warning" | "destructive" | "secondary";
  meta?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl glass card-hover p-6 hover:-translate-y-1 hover:border-primary/40",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        {Icon ? (
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-inset ring-primary/20">
            <Icon className="size-5" />
          </span>
        ) : (
          <span />
        )}
        {badge ? <Badge variant={badgeTone}>{badge}</Badge> : null}
      </div>

      <h3 className="mt-5 text-lg font-semibold tracking-tight group-hover:text-primary">
        {title}
      </h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>

      <div className="mt-5 flex items-center justify-between text-sm">
        {meta ? (
          <span className="text-xs text-muted-foreground">{meta}</span>
        ) : (
          <span />
        )}
        <span className="inline-flex items-center gap-1 font-medium text-primary">
          Read
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
