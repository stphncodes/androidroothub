import {
  CheckCircle2,
  ExternalLink,
  ListChecks,
  Wrench,
} from "lucide-react";

import type { RootGuide } from "@/types";
import { Card } from "@/components/ui/card";
import { GuideMeta } from "@/components/guides/guide-meta";
import { StepList } from "@/components/shared/step-list";
import { WarningCallout } from "@/components/shared/warning-callout";
import { Reveal } from "@/components/motion/reveal";

export function RootGuideView({ guide }: { guide: RootGuide }) {
  const locked =
    guide.bootloader === "locked" || guide.bootloader === "carrier-locked";

  return (
    <div className="space-y-10">
      {/* Overview */}
      <Reveal className="space-y-5">
        <GuideMeta guide={guide} />
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
          <p className="mt-3 max-w-3xl text-muted-foreground leading-relaxed">
            {guide.overview}
          </p>
        </div>
        {locked ? (
          <WarningCallout tone="danger" title="This device cannot be rooted">
            The bootloader is locked with no official unlock path. Do not pay for
            third-party “unlock services” — they are scams or malware. You can
            still remove bloatware over ADB without root.
          </WarningCallout>
        ) : (
          <WarningCallout tone="danger" title="Back up before you begin">
            Unlocking the bootloader performs a <strong>full factory reset</strong>{" "}
            and usually voids your warranty. Copy everything important to a PC or
            cloud first — this step cannot be undone.
          </WarningCallout>
        )}
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Requirements */}
        <Reveal>
          <Card className="glass h-full p-6">
            <h3 className="flex items-center gap-2 font-semibold">
              <ListChecks className="size-5 text-primary" />
              Requirements
            </h3>
            <ul className="mt-4 space-y-2.5">
              {guide.requirements.map((r) => (
                <li key={r} className="flex gap-2.5 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  {r}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>

        {/* Tools */}
        <Reveal delay={0.05}>
          <Card className="glass h-full p-6">
            <h3 className="flex items-center gap-2 font-semibold">
              <Wrench className="size-5 text-primary" />
              Tools needed
            </h3>
            <ul className="mt-4 space-y-3">
              {guide.tools.map((t) => (
                <li key={t.name} className="text-sm">
                  {t.url ? (
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary"
                    >
                      {t.name}
                      <ExternalLink className="size-3.5" />
                    </a>
                  ) : (
                    <span className="font-medium text-foreground">{t.name}</span>
                  )}
                  <p className="mt-0.5 text-muted-foreground">{t.description}</p>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>

      {/* Steps */}
      <Reveal className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">
          {locked ? "What you can verify" : "Step-by-step guide"}
        </h2>
        <StepList steps={guide.steps} />
      </Reveal>

      {/* Warnings */}
      <Reveal>
        <WarningCallout tone="warning" title="Risks & warnings">
          <ul className="mt-1 list-disc space-y-1.5 pl-4">
            {guide.warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </WarningCallout>
      </Reveal>

      {/* Resources */}
      <Reveal className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Resources & sources</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {guide.resources.map((res) => (
            <a
              key={res.url}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl glass p-4 transition-colors hover:border-primary/40"
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium group-hover:text-primary">
                  {res.label}
                </span>
                <span className="text-xs text-muted-foreground">
                  {res.source}
                </span>
              </span>
              <ExternalLink className="size-4 shrink-0 text-muted-foreground" />
            </a>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
