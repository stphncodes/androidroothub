import Link from "next/link";
import { ArrowUpRight, Smartphone } from "lucide-react";

import type { Brand } from "@/types";
import { cn } from "@/lib/utils";

export function brandInitials(name: string) {
  const cleaned = name.replace(/[·.].*$/, "").trim();
  return cleaned.slice(0, 2).toUpperCase();
}

export function DeviceCard({ brand }: { brand: Brand }) {
  const rootable = brand.models.filter(
    (m) => m.bootloader !== "locked" && m.bootloader !== "carrier-locked",
  ).length;

  return (
    <Link
      href={`/devices/${brand.slug}`}
      className="group relative block overflow-hidden rounded-2xl glass card-hover p-5 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_60px_-24px_var(--primary)]"
    >
      <div
        className={cn(
          "pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-gradient-to-br opacity-50 blur-2xl transition-opacity group-hover:opacity-80",
          brand.accent,
        )}
      />
      <div className="relative flex items-start justify-between">
        <div
          className={cn(
            "flex size-12 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-foreground ring-1 ring-inset ring-white/10",
            brand.accent,
          )}
        >
          {brandInitials(brand.name)}
        </div>
        <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>

      <h3 className="relative mt-4 text-lg font-semibold tracking-tight">
        {brand.name}
      </h3>
      <p className="relative mt-1.5 line-clamp-2 text-sm text-muted-foreground">
        {brand.description}
      </p>

      <div className="relative mt-4 flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Smartphone className="size-3.5" />
          {brand.models.length} models
        </span>
        <span className="h-3 w-px bg-border" />
        <span className={rootable ? "text-primary" : "text-destructive"}>
          {rootable > 0 ? `${rootable} rootable` : "Not rootable"}
        </span>
      </div>
    </Link>
  );
}
