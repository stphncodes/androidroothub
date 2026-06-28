import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { brands, findModel } from "@/lib/data/brands";
import { buildRootGuide, bootloaderLabel } from "@/lib/data/guides";
import { PageHero } from "@/components/shared/page-hero";
import { RootGuideView } from "@/components/guides/root-guide-view";
import { JsonLd } from "@/components/seo/json-ld";

export function generateStaticParams() {
  return brands.flatMap((b) =>
    b.models.map((m) => ({ brand: b.slug, model: m.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string; model: string }>;
}): Promise<Metadata> {
  const { brand, model } = await params;
  const found = findModel(brand, model);
  if (!found) return { title: "Device not found" };
  const name = `${found.brand.name} ${found.model.name}`;
  return {
    title: `How to Root ${name} (Bootloader: ${bootloaderLabel[found.model.bootloader]})`,
    description: `Root the ${name}: ${found.model.summary} Step-by-step with requirements, tools and safety warnings.`,
    alternates: { canonical: `/devices/${brand}/${model}` },
  };
}

export default async function ModelPage({
  params,
}: {
  params: Promise<{ brand: string; model: string }>;
}) {
  const { brand, model } = await params;
  const found = findModel(brand, model);
  if (!found) notFound();

  const guide = buildRootGuide(found.brand, found.model);
  const name = `${found.brand.name} ${found.model.name}`;
  const locked =
    guide.bootloader === "locked" || guide.bootloader === "carrier-locked";

  const howToLd = !locked
    ? {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: `How to root the ${name}`,
        description: guide.overview,
        step: guide.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.description,
        })),
      }
    : null;

  return (
    <>
      {howToLd ? <JsonLd data={howToLd} /> : null}
      <PageHero
        eyebrow={`${found.brand.name} · ${found.model.year ?? "Guide"}`}
        title={
          <>
            How to root the <span className="text-gradient">{found.model.name}</span>
          </>
        }
        description={found.model.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Devices", href: "/devices" },
          { label: found.brand.name, href: `/devices/${found.brand.slug}` },
          { label: found.model.name },
        ]}
      />

      <section className="mx-auto w-full max-w-6xl px-4 pb-24">
        <RootGuideView guide={guide} />
      </section>
    </>
  );
}
