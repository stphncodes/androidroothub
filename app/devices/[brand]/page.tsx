import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { brands, brandBySlug } from "@/lib/data/brands";
import { PageHero } from "@/components/shared/page-hero";
import { ModelCard } from "@/components/shared/model-card";
import { WarningCallout } from "@/components/shared/warning-callout";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";

export function generateStaticParams() {
  return brands.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}): Promise<Metadata> {
  const { brand: slug } = await params;
  const brand = brandBySlug(slug);
  if (!brand) return { title: "Brand not found" };
  return {
    title: `How to Root ${brand.name} — Bootloader & Models`,
    description: `${brand.name} rooting guide: ${brand.bootloaderPolicy} Browse per-model steps and difficulty.`,
    alternates: { canonical: `/devices/${brand.slug}` },
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand: slug } = await params;
  const brand = brandBySlug(slug);
  if (!brand) notFound();

  const allLocked = brand.models.every(
    (m) => m.bootloader === "locked" || m.bootloader === "carrier-locked",
  );

  return (
    <>
      <PageHero
        eyebrow="Brand guide"
        title={
          <>
            How to root <span className="text-gradient">{brand.name}</span>
          </>
        }
        description={brand.description}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Devices", href: "/devices" },
          { label: brand.name },
        ]}
      >
        <WarningCallout
          tone={allLocked ? "danger" : "info"}
          title="Bootloader policy"
          className="max-w-3xl"
        >
          {brand.bootloaderPolicy}
        </WarningCallout>
      </PageHero>

      <section className="mx-auto w-full max-w-6xl px-4 pb-24">
        <h2 className="mb-6 text-xl font-semibold tracking-tight">
          {brand.name} models{" "}
          <span className="text-muted-foreground">({brand.models.length})</span>
        </h2>
        <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {brand.models.map((model) => (
            <StaggerItem key={model.slug} className="h-full">
              <ModelCard model={model} brandSlug={brand.slug} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </>
  );
}
