import { searchModels, findModel, brands } from "@/lib/data/brands";
import { buildRootGuide, bootloaderLabel } from "@/lib/data/guides";

export interface AssistantAnswer {
  answer: string;
  deviceMatched: string | null;
  link: string | null;
}

/**
 * Turns a free-text question into a grounded answer using the structured
 * device database. This is the deterministic fallback that guarantees we never
 * invent flashing steps; the live web-research engine (later milestone) will
 * enrich the same shape.
 */
export function answerQuestion(rawQuery: string): AssistantAnswer {
  const query = rawQuery.trim();
  if (!query) {
    return {
      answer:
        "Tell me your exact phone model (for example “Samsung Galaxy A15” or “itel P65”) and I’ll pull up the bootloader status and the safe rooting steps.",
      deviceMatched: null,
      link: null,
    };
  }

  const matches = searchModels(query);
  if (matches.length > 0) {
    const top = matches[0];
    const found = findModel(top.brandSlug, top.slug);
    if (found) {
      const guide = buildRootGuide(found.brand, found.model);
      const locked =
        guide.bootloader === "locked" || guide.bootloader === "carrier-locked";

      const head = `${found.brand.name} ${found.model.name} — bootloader: ${bootloaderLabel[guide.bootloader]}, difficulty: ${guide.difficulty}.`;

      if (locked) {
        return {
          answer:
            `${head}\n\nThis device's bootloader cannot be unlocked through any official, safe method, so it cannot be rooted. ` +
            `Please avoid paid “unlock services” — they are scams or malware. The most useful thing you can still do is remove bloatware over ADB without root.`,
          deviceMatched: `${found.brand.name} ${found.model.name}`,
          link: `/devices/${found.brand.slug}/${found.model.slug}`,
        };
      }

      const steps = guide.steps
        .slice(0, 6)
        .map((s, i) => `${i + 1}. ${s.title} — ${s.description}`)
        .join("\n");

      return {
        answer:
          `${head}\n\nHere's the safe outline (full step-by-step with commands is on the device page):\n\n${steps}\n\n` +
          `⚠ Unlocking wipes your phone and usually voids the warranty. Back up first, and only ever flash an image that matches your exact build.`,
        deviceMatched: `${found.brand.name} ${found.model.name}`,
        link: `/devices/${found.brand.slug}/${found.model.slug}`,
      };
    }
  }

  // Brand-level fallback
  const brand = brands.find((b) =>
    query.toLowerCase().includes(b.slug.split("-")[0]),
  );
  if (brand) {
    return {
      answer: `For ${brand.name}: ${brand.bootloaderPolicy}\n\nOpen the ${brand.name} page to pick your exact model and see the verified steps.`,
      deviceMatched: brand.name,
      link: `/devices/${brand.slug}`,
    };
  }

  return {
    answer:
      `I couldn't match “${query}” to a device in the database yet. ` +
      `Try the brand + model (e.g. “Redmi Note 13”). In general: enable Developer Options → OEM Unlocking, unlock the bootloader with fastboot (this wipes the phone), patch the stock boot image with Magisk, then flash it. Never skip the backup.`,
    deviceMatched: null,
    link: "/root",
  };
}
