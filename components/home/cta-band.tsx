import Link from "next/link";
import { Sparkles, MessageCircleQuestion } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function CtaBand() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl glass-strong px-6 py-14 text-center sm:px-12">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,var(--brand-from),transparent_60%)] opacity-20" />
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-primary">
            <Sparkles className="size-4" />
            Not sure where to start?
          </span>
          <h2 className="mx-auto mt-6 max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Ask the Root Assistant about your exact phone
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Type your model and get the bootloader status, the safe method and
            the warnings — grounded in verified device data, never guesses.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="gradient">
              <Link href="/root">
                <Sparkles className="size-4" />
                Start with my device
              </Link>
            </Button>
            <Button asChild size="lg" variant="glass">
              <Link href="/devices">
                <MessageCircleQuestion className="size-4" />
                Browse all devices
              </Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
