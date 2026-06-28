import type { Metadata } from "next";

import { searchModels, findModel } from "@/lib/data/brands";
import { buildRootGuide, genericRootGuide } from "@/lib/data/guides";
import { PageHero } from "@/components/shared/page-hero";
import { SearchBar } from "@/components/shared/search-bar";
import { RootGuideView } from "@/components/guides/root-guide-view";
import { WarningCallout } from "@/components/shared/warning-callout";

export const metadata: Metadata = {
  title: "How to Root Android — Step-by-Step Magisk Guide",
  description:
    "Learn how to root any Android phone safely: unlock the bootloader, install ADB & Fastboot, patch the boot image with Magisk and verify root. Device-specific steps included.",
  alternates: { canonical: "/root" },
};

export default async function RootPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();

  let guide = genericRootGuide;
  let matchedName: string | null = null;

  if (query) {
    const matches = searchModels(query);
    if (matches.length > 0) {
      const found = findModel(matches[0].brandSlug, matches[0].slug);
      if (found) {
        guide = buildRootGuide(found.brand, found.model);
        matchedName = `${found.brand.name} ${found.model.name}`;
      }
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Root guide"
        title={
          matchedName ? (
            <>
              How to root the{" "}
              <span className="text-gradient">{matchedName}</span>
            </>
          ) : (
            <>
              How to <span className="text-gradient">root</span> any Android phone
            </>
          )
        }
        description="Enter your exact phone model for device-specific steps, or follow the universal Magisk flow below. We'll tell you honestly if your bootloader can't be unlocked."
        crumbs={[{ label: "Home", href: "/" }, { label: "Root" }]}
      >
        <div className="max-w-2xl">
          <SearchBar placeholder="Enter phone model (e.g. Samsung A15, itel P65)" />
        </div>
        {query && !matchedName ? (
          <div className="mt-5 max-w-2xl">
            <WarningCallout tone="info" title={`No exact match for “${query}” yet`}>
              We couldn&apos;t find that model in our database, so here&apos;s the
              universal flow. Ask the Root Assistant (bottom-right) for help with
              your specific device.
            </WarningCallout>
          </div>
        ) : null}
      </PageHero>

      <section className="mx-auto w-full max-w-6xl px-4 pb-24">
        <RootGuideView guide={guide} />
      </section>
    </>
  );
}
