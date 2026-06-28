import { AlertTriangle, BatteryWarning, FileWarning, ShieldX } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";

const warnings = [
  {
    icon: ShieldX,
    title: "Warranty voided",
    body: "Unlocking the bootloader usually voids your warranty. Samsung's Knox e-fuse trips permanently and can never be reset.",
  },
  {
    icon: FileWarning,
    title: "Full data wipe",
    body: "Unlocking forces a factory reset — every photo, message and app is erased. Always back up to a PC or cloud first.",
  },
  {
    icon: AlertTriangle,
    title: "Brick risk",
    body: "Flashing the wrong or mismatched firmware can hard-brick your phone. Only ever flash images that match your exact model.",
  },
  {
    icon: BatteryWarning,
    title: "Apps may break",
    body: "Banking, Google Wallet and some streaming apps fail Play Integrity on rooted devices and may stop working.",
  },
];

export function SafetyWarnings() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-20">
      <div className="relative overflow-hidden rounded-3xl border border-destructive/20 bg-destructive/[0.04] p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-destructive/10 blur-3xl" />
        <SectionHeading
          align="left"
          eyebrow="Read this first"
          title="The risks we never hide"
          description="Rooting is powerful but not reversible in every way. Understand these four realities before you flash anything."
        />

        <StaggerGroup className="relative mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {warnings.map((w) => (
            <StaggerItem key={w.title}>
              <div className="flex h-full gap-4 rounded-2xl glass p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-destructive/15 text-destructive">
                  <w.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{w.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {w.body}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
