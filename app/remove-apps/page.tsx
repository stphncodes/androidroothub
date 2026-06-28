import type { Metadata } from "next";
import {
  Usb,
  Bug,
  MonitorSmartphone,
  TerminalSquare,
  PackageX,
  PowerOff,
  FolderTree,
  Boxes,
  Check,
  X,
} from "lucide-react";

import {
  adbDebloatExamples,
  safeToRemove,
  neverRemove,
} from "@/lib/data/guides";
import { PageHero } from "@/components/shared/page-hero";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "@/components/shared/code-block";
import { WarningCallout } from "@/components/shared/warning-callout";

export const metadata: Metadata = {
  title: "Remove System Apps & Bloatware on Android (ADB + Root)",
  description:
    "Delete preinstalled system apps and bloatware on Android — with Developer Options using ADB (pm uninstall --user 0), or without root via disabling, plus root file manager and Magisk debloat modules.",
  alternates: { canonical: "/remove-apps" },
};

const withDevSteps = [
  {
    icon: Bug,
    title: "Enable Developer Options",
    body: "Settings → About phone → tap 'Build number' 7 times.",
  },
  {
    icon: Usb,
    title: "Enable USB debugging",
    body: "Settings → System → Developer options → turn on 'USB debugging'.",
  },
  {
    icon: MonitorSmartphone,
    title: "Connect to your PC",
    body: "Plug in via USB and accept the RSA authorisation prompt on the phone.",
  },
  {
    icon: TerminalSquare,
    title: "Run ADB commands",
    body: "Open a terminal where ADB is installed and use the commands below.",
  },
];

const withoutDevMethods = [
  {
    icon: PackageX,
    title: "Normal uninstall",
    body: "Long-press the app icon → Uninstall, or Settings → Apps → select app → Uninstall. Works only for user-removable apps.",
    tag: "Easiest",
    tone: "success" as const,
  },
  {
    icon: PowerOff,
    title: "Disable the app",
    body: "Settings → Apps → select the system app → Disable. It stops running and hides, without deleting it. Fully reversible.",
    tag: "No root",
    tone: "secondary" as const,
  },
  {
    icon: FolderTree,
    title: "Root file manager",
    body: "With root, a file manager can delete the APK from /system/app or /system/priv-app. Powerful but risky — wrong deletions cause bootloops.",
    tag: "Root only",
    tone: "warning" as const,
  },
  {
    icon: Boxes,
    title: "Magisk debloat module",
    body: "A systemless debloat module hides vendor apps without touching the real system partition, so it's easy to undo by removing the module.",
    tag: "Root · safest delete",
    tone: "default" as const,
  },
];

export default function RemoveAppsPage() {
  return (
    <>
      <PageHero
        eyebrow="Debloat guide"
        title={
          <>
            Remove <span className="text-gradient">system apps</span> &amp;
            bloatware
          </>
        }
        description="Two routes: the ADB method using Developer Options (no root, reversible) and the no-Developer-Options methods. Most people only need the single ADB command."
        crumbs={[{ label: "Home", href: "/" }, { label: "Remove Apps" }]}
      />

      <section className="mx-auto w-full max-w-5xl px-4 pb-24">
        <Tabs defaultValue="with-dev" className="w-full">
          <div className="flex justify-center">
            <TabsList>
              <TabsTrigger value="with-dev">With Developer Options</TabsTrigger>
              <TabsTrigger value="without-dev">
                Without Developer Options
              </TabsTrigger>
            </TabsList>
          </div>

          {/* WITH DEVELOPER OPTIONS */}
          <TabsContent value="with-dev" className="space-y-8">
            <WarningCallout tone="success" title="The safe, reversible way">
              <code className="rounded bg-secondary px-1.5 py-0.5 text-xs">
                pm uninstall --user 0
              </code>{" "}
              removes an app for your user but keeps it in the firmware — so a
              factory reset (or one command) brings it back. No root needed.
            </WarningCallout>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {withDevSteps.map((step, i) => (
                <Card key={step.title} className="glass p-5">
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                      <step.icon className="size-5" />
                    </span>
                    <span className="text-2xl font-bold text-foreground/10">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-semibold">{step.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    {step.body}
                  </p>
                </Card>
              ))}
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold">ADB command reference</h3>
              {adbDebloatExamples.map((ex) => (
                <CodeBlock key={ex.command} label={ex.label} code={ex.command} />
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="border-success/30 bg-success/[0.05] p-6">
                <h3 className="flex items-center gap-2 font-semibold text-success">
                  <Check className="size-5" />
                  Usually safe to remove
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                  {safeToRemove.map((s) => (
                    <li key={s} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-success" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>
              <Card className="border-destructive/30 bg-destructive/[0.05] p-6">
                <h3 className="flex items-center gap-2 font-semibold text-destructive">
                  <X className="size-5" />
                  Never remove these
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                  {neverRemove.map((s) => (
                    <li key={s} className="flex gap-2">
                      <X className="mt-0.5 size-4 shrink-0 text-destructive" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </TabsContent>

          {/* WITHOUT DEVELOPER OPTIONS */}
          <TabsContent value="without-dev" className="space-y-8">
            <WarningCallout tone="info" title="No PC? No problem">
              You can disable or uninstall many apps directly on the phone. Truly
              deleting protected system APKs requires root — use the safest option
              that meets your need.
            </WarningCallout>

            <div className="grid gap-4 sm:grid-cols-2">
              {withoutDevMethods.map((m) => (
                <Card key={m.title} className="glass h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-inset ring-primary/20">
                      <m.icon className="size-5" />
                    </span>
                    <Badge variant={m.tone}>{m.tag}</Badge>
                  </div>
                  <h3 className="mt-4 font-semibold">{m.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                    {m.body}
                  </p>
                </Card>
              ))}
            </div>

            <WarningCallout tone="warning" title="Disable before you delete">
              If you&apos;re unsure whether an app is safe to remove, disable it
              first and use the phone for a few days. If nothing breaks, it&apos;s
              safe to uninstall.
            </WarningCallout>
          </TabsContent>
        </Tabs>
      </section>
    </>
  );
}
