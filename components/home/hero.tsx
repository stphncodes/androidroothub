"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Trash2,
  Unlock,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/shared/search-bar";
import { CodeBlock } from "@/components/shared/code-block";

const easing = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: easing },
  }),
};

const trust = [
  "XDA Developers",
  "Magisk / GitHub",
  "OEM Docs",
  "Android Police",
  "Reddit",
  "Lifewire",
];

export function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-32 sm:pt-40">
      <div className="flex flex-col items-center text-center">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-muted-foreground">
            <Sparkles className="size-4 text-primary" />
            Researched guides for 12+ brands · updated for 2026
          </span>
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          Learn How to <span className="text-gradient">Root &amp; Unroot</span>{" "}
          Any Android Device
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl"
        >
          Step-by-step rooting, unrooting and bloatware removal — with the
          bootloader truth, warranty warnings and brick risks other guides leave
          out. Built for real devices, not generic copy-paste.
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-9 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row"
        >
          <Button asChild size="lg" variant="gradient">
            <Link href="/root">
              <Unlock className="size-4" />
              Root My Phone
            </Link>
          </Button>
          <Button asChild size="lg" variant="glass">
            <Link href="/unroot">
              <ShieldCheck className="size-4" />
              Unroot Guide
            </Link>
          </Button>
          <Button asChild size="lg" variant="glass">
            <Link href="/remove-apps">
              <Trash2 className="size-4" />
              Remove System Apps
            </Link>
          </Button>
        </motion.div>

        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-10 w-full max-w-2xl"
        >
          <SearchBar />
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <ArrowRight className="size-3.5" />
            Try “Samsung Galaxy A15”, “Redmi Note 13” or “itel P65”
          </p>
        </motion.div>
      </div>

      {/* Hero terminal preview */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45, ease: easing }}
        className="mx-auto mt-16 max-w-3xl"
      >
        <div className="glass-strong rounded-3xl p-2 shadow-2xl shadow-black/30">
          <CodeBlock
            label="root-with-magisk.sh"
            code={`# 1 · unlock the bootloader (wipes the device)
fastboot flashing unlock

# 2 · patch the stock boot image in the Magisk app, then:
fastboot flash init_boot magisk_patched.img
fastboot reboot

# 3 · verify root
adb shell su   # a '#' prompt = success ✓`}
          />
        </div>
      </motion.div>

      {/* Trust row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="mt-12"
      >
        <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Cross-checked against
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {trust.map((t) => (
            <span
              key={t}
              className="text-sm font-medium text-muted-foreground/70"
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
