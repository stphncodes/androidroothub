import { AlertTriangle, Info, ShieldAlert, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";

const styles = {
  danger: {
    icon: ShieldAlert,
    wrap: "border-destructive/30 bg-destructive/10",
    text: "text-destructive",
  },
  warning: {
    icon: AlertTriangle,
    wrap: "border-warning/30 bg-warning/10",
    text: "text-warning",
  },
  info: {
    icon: Info,
    wrap: "border-primary/30 bg-primary/10",
    text: "text-primary",
  },
  success: {
    icon: ShieldCheck,
    wrap: "border-success/30 bg-success/10",
    text: "text-success",
  },
} as const;

export function WarningCallout({
  tone = "warning",
  title,
  children,
  className,
}: {
  tone?: keyof typeof styles;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const s = styles[tone];
  const Icon = s.icon;
  return (
    <div
      className={cn(
        "flex gap-3.5 rounded-2xl border p-4 sm:p-5",
        s.wrap,
        className,
      )}
    >
      <Icon className={cn("mt-0.5 size-5 shrink-0", s.text)} />
      <div className="space-y-1 text-sm">
        {title ? (
          <p className={cn("font-semibold", s.text)}>{title}</p>
        ) : null}
        <div className="text-foreground/80 leading-relaxed [&_a]:underline">
          {children}
        </div>
      </div>
    </div>
  );
}
