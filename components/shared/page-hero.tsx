import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

export interface Crumb {
  label: string;
  href?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative mx-auto w-full max-w-6xl px-4 pb-10 pt-32 sm:pt-36",
        className,
      )}
    >
      {crumbs && crumbs.length > 0 ? (
        <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          {crumbs.map((c, i) => (
            <span key={`${c.label}-${i}`} className="flex items-center gap-1.5">
              {c.href ? (
                <Link href={c.href} className="transition-colors hover:text-foreground">
                  {c.label}
                </Link>
              ) : (
                <span className="text-foreground">{c.label}</span>
              )}
              {i < crumbs.length - 1 ? (
                <ChevronRight className="size-3.5 opacity-60" />
              ) : null}
            </span>
          ))}
        </nav>
      ) : null}

      <Reveal className="max-w-3xl space-y-4">
        {eyebrow ? (
          <span className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-primary">
            <span className="size-1.5 rounded-full bg-primary animate-pulse" />
            {eyebrow}
          </span>
        ) : null}
        <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="max-w-2xl text-pretty text-lg text-muted-foreground">
            {description}
          </p>
        ) : null}
      </Reveal>

      {children ? <div className="mt-8">{children}</div> : null}
    </section>
  );
}
