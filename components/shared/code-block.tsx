"use client";

import * as React from "react";
import { Check, Copy, Terminal } from "lucide-react";

import { cn } from "@/lib/utils";

export function CodeBlock({
  code,
  label,
  className,
}: {
  code: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const copy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  }, [code]);

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border bg-[oklch(0.12_0.02_256)]/80",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-border/70 px-4 py-2">
        <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Terminal className="size-3.5 text-primary" />
          {label ?? "terminal"}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy command"
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-primary" /> Copied
            </>
          ) : (
            <>
              <Copy className="size-3.5" /> Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 text-sm leading-relaxed">
        <code className="font-mono text-emerald-200/90 whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
}
