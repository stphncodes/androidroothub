"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, Smartphone, CornerDownLeft } from "lucide-react";

import { cn } from "@/lib/utils";
import { searchModels } from "@/lib/data/brands";
import { bootloaderTone, bootloaderLabel } from "@/lib/data/guides";
import { Badge } from "@/components/ui/badge";

export function SearchBar({
  placeholder = "Enter phone model (e.g. Samsung A15, itel P65)",
  className,
  autoFocus = false,
}: {
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const wrapRef = React.useRef<HTMLDivElement>(null);

  const results = React.useMemo(() => searchModels(query), [query]);

  React.useEffect(() => {
    function onClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function go(href: string) {
    setOpen(false);
    router.push(href);
  }

  function submit() {
    if (results.length > 0) {
      const m = results[Math.min(active, results.length - 1)];
      go(`/devices/${m.brandSlug}/${m.slug}`);
    } else if (query.trim()) {
      go(`/root?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <div ref={wrapRef} className={cn("relative w-full", className)}>
      <div className="flex items-center gap-2 rounded-2xl glass-strong p-2 pl-4 shadow-xl shadow-black/20 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/25">
        <Search className="size-5 shrink-0 text-muted-foreground" />
        {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
        <input
          autoFocus={autoFocus}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter") {
              submit();
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          placeholder={placeholder}
          className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground sm:text-base"
        />
        <button
          type="button"
          onClick={submit}
          className="hidden h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 active:scale-95 sm:inline-flex"
        >
          Search
          <CornerDownLeft className="size-4" />
        </button>
      </div>

      {open && query.trim() ? (
        <div className="absolute z-40 mt-2 w-full overflow-hidden rounded-2xl glass-strong p-1.5 shadow-2xl shadow-black/40">
          {results.length > 0 ? (
            results.map((m, i) => (
              <button
                key={`${m.brandSlug}-${m.slug}`}
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => go(`/devices/${m.brandSlug}/${m.slug}`)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                  active === i ? "bg-accent" : "hover:bg-accent/60",
                )}
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary/12 text-primary">
                  <Smartphone className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">
                    {m.brand} {m.name}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {m.chipset ?? "Android device"}
                  </span>
                </span>
                <Badge variant={bootloaderTone[m.bootloader]}>
                  {bootloaderLabel[m.bootloader]}
                </Badge>
              </button>
            ))
          ) : (
            <button
              type="button"
              onClick={submit}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left hover:bg-accent/60"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary/12 text-primary">
                <Search className="size-4" />
              </span>
              <span className="text-sm">
                Research{" "}
                <span className="font-medium text-foreground">
                  “{query.trim()}”
                </span>{" "}
                with Root Assistant
              </span>
            </button>
          )}
        </div>
      ) : null}
    </div>
  );
}
