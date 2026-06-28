import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { brands } from "@/lib/data/brands";
import { Button } from "@/components/ui/button";
import { DeviceCard } from "@/components/shared/device-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";

export function PopularDevices() {
  const top = [...brands].sort((a, b) => b.popularity - a.popularity).slice(0, 8);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-20">
      <SectionHeading
        eyebrow="Device database"
        title="Popular devices & brands"
        description="Pick your manufacturer to see the real bootloader policy and verified, model-specific steps. We flag the brands you simply can't root."
      />

      <StaggerGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {top.map((brand) => (
          <StaggerItem key={brand.slug}>
            <DeviceCard brand={brand} />
          </StaggerItem>
        ))}
      </StaggerGroup>

      <div className="mt-10 flex justify-center">
        <Button asChild variant="outline" size="lg">
          <Link href="/devices">
            Browse the full device database
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
