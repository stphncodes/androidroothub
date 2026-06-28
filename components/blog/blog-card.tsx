import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";

import type { BlogPost } from "@/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export function BlogCard({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl glass card-hover hover:-translate-y-1 hover:border-primary/40",
        featured && "lg:flex-row",
      )}
    >
      <div
        className={cn(
          "relative flex shrink-0 items-end overflow-hidden bg-gradient-to-br p-5",
          post.cover,
          featured ? "lg:w-1/2 min-h-52" : "min-h-36",
        )}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,oklch(1_0_0/0.12),transparent_60%)]" />
        <Badge variant="glass" className="relative">
          {post.category}
        </Badge>
      </div>

      <div className={cn("flex flex-1 flex-col p-6", featured && "lg:p-8")}>
        <h3
          className={cn(
            "font-semibold tracking-tight group-hover:text-primary",
            featured ? "text-2xl" : "text-lg",
          )}
        >
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
          {post.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-3">
            <span>{formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" />
              {post.readingTime}
            </span>
          </span>
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
        </div>
      </div>
    </Link>
  );
}
