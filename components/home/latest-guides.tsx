import {
  Unlock,
  ShieldCheck,
  Trash2,
  Terminal,
  Bug,
  BookOpen,
} from "lucide-react";

import { GuideCard } from "@/components/shared/guide-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";

const guides = [
  {
    href: "/root",
    title: "Root any Android with Magisk",
    description:
      "The complete, safe flow: unlock the bootloader, patch the boot image and verify root — adapted to your exact device.",
    icon: Unlock,
    badge: "Core guide",
    badgeTone: "default" as const,
    meta: "Updated 2026",
  },
  {
    href: "/unroot",
    title: "Unroot & restore stock",
    description:
      "Temporary unroot, full Magisk removal, factory reset, restoring firmware and relocking the bootloader — in the right order.",
    icon: ShieldCheck,
    badge: "Reversible",
    badgeTone: "success" as const,
    meta: "5 methods",
  },
  {
    href: "/remove-apps",
    title: "Remove system apps & bloatware",
    description:
      "Debloat with one ADB command — no root needed — plus the root and Magisk routes for deeper cleanup.",
    icon: Trash2,
    badge: "No root needed",
    badgeTone: "secondary" as const,
    meta: "ADB + root",
  },
  {
    href: "/remove-apps",
    title: "ADB debloat command reference",
    description:
      "Copy-paste pm uninstall, disable and restore commands with a safe-to-remove vs never-remove cheat sheet.",
    icon: Terminal,
    badge: "Cheat sheet",
    badgeTone: "secondary" as const,
    meta: "Developer Options",
  },
  {
    href: "/blog/fix-android-bootloop-after-root",
    title: "Fix a bootloop after rooting",
    description:
      "The recovery ladder from soft reboot to reflashing stock, least to most destructive — get your phone booting again.",
    icon: Bug,
    badge: "Troubleshooting",
    badgeTone: "warning" as const,
    meta: "7 min read",
  },
  {
    href: "/blog/is-rooting-android-safe-in-2026",
    title: "Is rooting safe in 2026?",
    description:
      "A clear-eyed look at the risks — Play Integrity, banking apps, bricking — and how to decide if it's right for you.",
    icon: BookOpen,
    badge: "Editorial",
    badgeTone: "default" as const,
    meta: "8 min read",
  },
];

export function LatestGuides() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-20">
      <SectionHeading
        eyebrow="Latest guides"
        title="Everything you need, start to finish"
        description="From your first unlock to recovering a bootloop — each guide is structured, ordered and honest about the risks."
      />

      <StaggerGroup className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <StaggerItem key={g.title} className="h-full">
            <GuideCard {...g} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
