import type { Metadata } from "next";

import { brands, allModels } from "@/lib/data/brands";
import { PageHero } from "@/components/shared/page-hero";
import { SearchBar } from "@/components/shared/search-bar";
import { DeviceCard } from "@/components/shared/device-card";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Android Device Database — Root Status by Brand & Model",
  description:
    "Browse rooting and bootloader-unlock status for Samsung, Xiaomi, Google Pixel, OnePlus, Tecno, Infinix, itel, Oppo, Vivo, Motorola, Nokia and Huawei devices.",
  alternates: { canonical: "/devices" },
};

export default function DevicesPage() {
  const sorted = [...brands].sort((a, b) => b.popularity - a.popularity);
  const rootable = allModels.filter(
    (m) => m.bootloader !== "locked" && m.bootloader !== "carrier-locked",
  ).length;

  return (
    <>
      <PageHero
        eyebrow="Device database"
        title={
          <>
            The Android <span className="text-gradient">device database</span>
          </>
        }
        description="Pick your manufacturer to see the documented bootloader policy, per-model difficulty and verified steps. We're upfront about the brands you can't root."
        crumbs={[{ label: "Home", href: "/" }, { label: "Devices" }]}
      >
        <div className="max-w-2xl">
          <SearchBar />
        </div>
        <div className="mt-6 flex flex-wrap gap-6 text-sm text-muted-foreground">
          <span>
            <span className="text-2xl font-bold text-foreground">
              {brands.length}
            </span>{" "}
            brands
          </span>
          <span>
            <span className="text-2xl font-bold text-foreground">
              {allModels.length}
            </span>{" "}
            models
          </span>
          <span>
            <span className="text-2xl font-bold text-primary">{rootable}</span>{" "}
            rootable
          </span>
        </div>
      </PageHero>

      <section className="mx-auto w-full max-w-6xl px-4 pb-24">
        <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((brand) => (
            <StaggerItem key={brand.slug}>
              <DeviceCard brand={brand} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </>
  );
}
