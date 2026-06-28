import type { Metadata } from "next";
import { ArrowDownToLine } from "lucide-react";

import { unrootMethods } from "@/lib/data/guides";
import { PageHero } from "@/components/shared/page-hero";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/code-block";
import { WarningCallout } from "@/components/shared/warning-callout";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "How to Unroot Android — Remove Root & Restore Stock",
  description:
    "Unroot any Android phone: temporary unroot, full Magisk removal, factory reset, restoring stock firmware and relocking the bootloader — explained in the correct order.",
  alternates: { canonical: "/unroot" },
};

const riskTone = {
  low: "success",
  medium: "warning",
  high: "destructive",
} as const;

export default function UnrootPage() {
  return (
    <>
      <PageHero
        eyebrow="Unroot guide"
        title={
          <>
            How to <span className="text-gradient">unroot</span> &amp; restore stock
          </>
        }
        description="Five ways to reverse root, from a quick temporary hide to a full firmware restore and bootloader relock. Pick the level that matches your goal."
        crumbs={[{ label: "Home", href: "/" }, { label: "Unroot" }]}
      >
        <WarningCallout tone="warning" title="A factory reset alone does NOT unroot" className="max-w-2xl">
          Wiping your phone clears your data but leaves the patched boot image and
          unlocked bootloader in place. To truly unroot you must remove Magisk or
          reflash stock — see the methods below.
        </WarningCallout>
      </PageHero>

      <section className="mx-auto w-full max-w-5xl px-4 pb-24">
        <StaggerGroup className="grid gap-5">
          {unrootMethods.map((method, i) => (
            <StaggerItem key={method.id}>
              <Card className="glass overflow-hidden p-0">
                <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-lg font-bold text-primary ring-1 ring-inset ring-primary/20">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-xl font-semibold tracking-tight">
                        {method.title}
                      </h2>
                      <Badge variant={riskTone[method.risk]}>
                        {method.risk} risk
                      </Badge>
                    </div>
                    <p className="mt-1.5 text-muted-foreground">{method.blurb}</p>

                    <ol className="mt-4 space-y-2.5">
                      {method.steps.map((step, si) => (
                        <li
                          key={si}
                          className="flex gap-3 text-sm text-foreground/85"
                        >
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold text-muted-foreground">
                            {si + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>

                    {"command" in method && method.command ? (
                      <CodeBlock code={method.command} className="mt-4" />
                    ) : null}
                  </div>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal className="mt-10">
          <WarningCallout tone="danger" title="Relock with extreme care">
            Only relock the bootloader on <strong>100% unmodified stock firmware</strong>.
            Relocking with any modified system partition can hard-brick the device.
            When in doubt, leave it unlocked.
          </WarningCallout>
        </Reveal>

        <Reveal className="mt-8">
          <a
            href="https://github.com/topjohnwu/Magisk/blob/master/docs/install.md#uninstallation"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowDownToLine className="size-4" />
            Official Magisk uninstall documentation
          </a>
        </Reveal>
      </section>
    </>
  );
}
