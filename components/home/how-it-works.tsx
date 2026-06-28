import { Search, ShieldAlert, Wrench, CheckCircle2 } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";

const steps = [
  {
    icon: Search,
    title: "Find your device",
    body: "Search your exact model. We pull the documented bootloader status — and tell you up front if it can't be unlocked.",
  },
  {
    icon: ShieldAlert,
    title: "Read the risks",
    body: "Warranty, data wipe and brick risk are shown before any command, so you go in with eyes open.",
  },
  {
    icon: Wrench,
    title: "Follow the steps",
    body: "Ordered, copy-paste commands for ADB, Fastboot and Magisk — tailored to your phone's partitions.",
  },
  {
    icon: CheckCircle2,
    title: "Verify & reverse",
    body: "Confirm root works, then keep the unroot path handy to restore stock and relock whenever you want.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-20">
      <SectionHeading
        eyebrow="How it works"
        title="Confidence at every step"
        description="A repeatable, honest process — the same whether you're on a Pixel or a budget Transsion device."
      />

      <StaggerGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <StaggerItem key={step.title} className="h-full">
            <div className="relative h-full overflow-hidden rounded-2xl glass p-6">
              <span className="absolute right-4 top-3 text-5xl font-bold text-foreground/5">
                0{i + 1}
              </span>
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-inset ring-primary/20">
                <step.icon className="size-6" />
              </span>
              <h3 className="mt-5 font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {step.body}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
