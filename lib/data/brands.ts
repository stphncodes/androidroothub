import type { Brand } from "@/types";

/**
 * Brand-level data. Bootloader policies below reflect widely documented,
 * manufacturer-level realities (XDA / OEM docs). Per-model specifics should
 * always be verified by the research engine before flashing — the UI makes
 * this caveat explicit.
 */
export const brands: Brand[] = [
  {
    name: "Samsung",
    slug: "samsung",
    description:
      "Global Exynos models are usually unlockable via the OEM Unlocking toggle. US/Canada Snapdragon variants (incl. most carrier units) are bootloader-locked and cannot be rooted.",
    accent: "from-blue-500/30 to-indigo-500/20",
    bootloaderPolicy:
      "Unlockable on most international Exynos units. Rooting permanently trips Knox — Samsung Pay, Secure Folder and warranty are lost for good.",
    popularity: 100,
    models: [
      {
        name: "Galaxy A15",
        slug: "galaxy-a15",
        year: "2024",
        bootloader: "unlockable",
        difficulty: "Moderate",
        chipset: "MediaTek Helio G99 / Exynos 1280",
        summary:
          "International variants expose OEM Unlocking. Root with a Magisk-patched AP firmware image via Odin.",
      },
      {
        name: "Galaxy S24 (Exynos)",
        slug: "galaxy-s24-exynos",
        year: "2024",
        bootloader: "unlockable",
        difficulty: "Advanced",
        chipset: "Exynos 2400",
        summary:
          "Global Exynos S24 can be unlocked + rooted. Snapdragon US units are locked.",
      },
      {
        name: "Galaxy S24 (US/Snapdragon)",
        slug: "galaxy-s24-snapdragon",
        year: "2024",
        bootloader: "locked",
        difficulty: "Expert",
        chipset: "Snapdragon 8 Gen 3",
        summary:
          "US & carrier Snapdragon units ship with a permanently locked bootloader. Rooting is not possible.",
      },
      {
        name: "Galaxy A54",
        slug: "galaxy-a54",
        year: "2023",
        bootloader: "unlockable",
        difficulty: "Moderate",
        chipset: "Exynos 1380",
        summary:
          "OEM Unlocking available internationally. Standard Odin + Magisk AP patch workflow.",
      },
    ],
  },
  {
    name: "Google Pixel",
    slug: "google-pixel",
    description:
      "The reference rooting experience. Bootloader unlocks cleanly via OEM Unlocking, and Magisk officially supports patching the factory boot image. Verizon-locked units are the exception.",
    accent: "from-emerald-500/30 to-teal-500/20",
    bootloaderPolicy:
      "Officially unlockable (except Verizon models). Factory images are public, making Magisk root the most reliable of any brand.",
    popularity: 92,
    models: [
      {
        name: "Pixel 8",
        slug: "pixel-8",
        year: "2023",
        bootloader: "unlockable",
        difficulty: "Easy",
        chipset: "Google Tensor G3",
        summary:
          "Enable OEM Unlocking, fastboot flashing unlock, patch the init_boot image with Magisk, flash. Cleanest root available.",
      },
      {
        name: "Pixel 7a",
        slug: "pixel-7a",
        year: "2023",
        bootloader: "unlockable",
        difficulty: "Easy",
        chipset: "Google Tensor G2",
        summary:
          "Same Magisk init_boot workflow as the 8 series. Factory image provided by Google.",
      },
      {
        name: "Pixel 6",
        slug: "pixel-6",
        year: "2021",
        bootloader: "unlockable",
        difficulty: "Easy",
        chipset: "Google Tensor",
        summary:
          "First Tensor device. Uses the init_boot/boot split — patch with the latest Magisk.",
      },
    ],
  },
  {
    name: "Xiaomi · Redmi · POCO",
    slug: "xiaomi",
    description:
      "Unlockable through Xiaomi's official Mi Unlock Tool, but a mandatory account-bound waiting period (often 7+ days, tightened further in 2024) applies before the bootloader opens.",
    accent: "from-orange-500/30 to-amber-500/20",
    bootloaderPolicy:
      "Unlock requires the Mi Unlock Tool, a Mi account bound to the device, and a forced waiting period. 2024 policy adds monthly quotas and eligibility checks.",
    popularity: 88,
    models: [
      {
        name: "Redmi Note 13",
        slug: "redmi-note-13",
        year: "2024",
        bootloader: "unlockable-with-code",
        difficulty: "Moderate",
        chipset: "Snapdragon 685 / Dimensity 6080",
        summary:
          "Bind account in Mi Unlock, wait out the timer, then patch the HyperOS boot.img with Magisk.",
      },
      {
        name: "POCO X6 Pro",
        slug: "poco-x6-pro",
        year: "2024",
        bootloader: "unlockable-with-code",
        difficulty: "Moderate",
        chipset: "Dimensity 8300 Ultra",
        summary:
          "Same Mi Unlock flow. Extract boot.img from the matching HyperOS fastboot ROM before patching.",
      },
      {
        name: "Redmi Note 12",
        slug: "redmi-note-12",
        year: "2023",
        bootloader: "unlockable-with-code",
        difficulty: "Moderate",
        chipset: "Snapdragon 685",
        summary:
          "Well documented on XDA. Mi Unlock + Magisk-patched boot image.",
      },
    ],
  },
  {
    name: "OnePlus",
    slug: "oneplus",
    description:
      "Historically one of the most unlock-friendly brands. Most models accept fastboot OEM unlock; newer/region-specific units can be tougher.",
    accent: "from-red-500/30 to-rose-500/20",
    bootloaderPolicy:
      "Unlock with `fastboot oem unlock`. T-Mobile/Verizon US variants may require an additional carrier unlock or are restricted.",
    popularity: 80,
    models: [
      {
        name: "OnePlus 12",
        slug: "oneplus-12",
        year: "2024",
        bootloader: "unlockable",
        difficulty: "Moderate",
        chipset: "Snapdragon 8 Gen 3",
        summary:
          "Enable OEM Unlocking, fastboot unlock, patch the OxygenOS boot.img with Magisk.",
      },
      {
        name: "OnePlus Nord 3",
        slug: "oneplus-nord-3",
        year: "2023",
        bootloader: "unlockable",
        difficulty: "Moderate",
        chipset: "Dimensity 9000",
        summary:
          "Standard fastboot unlock + Magisk patch. Grab the matching firmware payload.bin for boot.img.",
      },
    ],
  },
  {
    name: "Motorola",
    slug: "motorola",
    description:
      "Unlockable through Motorola's official unlock portal, which issues a per-device code. Some carrier models are explicitly ineligible.",
    accent: "from-sky-500/30 to-blue-500/20",
    bootloaderPolicy:
      "Request a code on Motorola's official Bootloader Unlock page. Unlocking voids warranty; a number of carrier SKUs are not eligible.",
    popularity: 64,
    models: [
      {
        name: "Moto G Power (2024)",
        slug: "moto-g-power-2024",
        year: "2024",
        bootloader: "unlockable-with-code",
        difficulty: "Moderate",
        chipset: "Dimensity 7020",
        summary:
          "Get the unlock code from Motorola, fastboot unlock, then Magisk-patch the boot image.",
      },
      {
        name: "Edge 40",
        slug: "edge-40",
        year: "2023",
        bootloader: "unlockable-with-code",
        difficulty: "Moderate",
        chipset: "Dimensity 8020",
        summary:
          "Official code-based unlock. Near-stock Android makes Magisk straightforward.",
      },
    ],
  },
  {
    name: "Tecno",
    slug: "tecno",
    description:
      "Transsion brand, mostly MediaTek. Many models expose fastboot flashing unlock, with root via a Magisk-patched stock boot.img — but firmware availability varies by region.",
    accent: "from-violet-500/30 to-purple-500/20",
    bootloaderPolicy:
      "Frequently unlockable via `fastboot flashing unlock`. Sourcing the exact stock firmware for the boot.img is the main hurdle.",
    popularity: 58,
    models: [
      {
        name: "Tecno Camon 30",
        slug: "tecno-camon-30",
        year: "2024",
        bootloader: "varies",
        difficulty: "Advanced",
        chipset: "MediaTek / Snapdragon (region)",
        summary:
          "Check OEM Unlocking in Developer Options. If fastboot unlock succeeds, patch the matching stock boot.img with Magisk.",
      },
      {
        name: "Tecno Spark 20",
        slug: "tecno-spark-20",
        year: "2024",
        bootloader: "varies",
        difficulty: "Advanced",
        chipset: "MediaTek Helio G85",
        summary:
          "Budget MediaTek device. Unlock support is model/region dependent — verify before flashing.",
      },
    ],
  },
  {
    name: "Infinix",
    slug: "infinix",
    description:
      "Transsion sibling to Tecno. MediaTek-heavy lineup where fastboot unlocking is often possible, but stock firmware for a clean boot.img can be hard to find.",
    accent: "from-fuchsia-500/30 to-pink-500/20",
    bootloaderPolicy:
      "Often unlockable via fastboot. The challenge is obtaining matching official firmware to extract boot.img.",
    popularity: 55,
    models: [
      {
        name: "Infinix Note 40",
        slug: "infinix-note-40",
        year: "2024",
        bootloader: "varies",
        difficulty: "Advanced",
        chipset: "MediaTek Helio G99",
        summary:
          "Enable OEM Unlocking, attempt fastboot unlock, then Magisk-patch the matching XOS boot.img.",
      },
      {
        name: "Infinix Hot 40",
        slug: "infinix-hot-40",
        year: "2024",
        bootloader: "varies",
        difficulty: "Advanced",
        chipset: "MediaTek Helio G88",
        summary:
          "Entry-level MediaTek. Confirm unlock eligibility and firmware availability first.",
      },
    ],
  },
  {
    name: "itel",
    slug: "itel",
    description:
      "Budget Transsion brand. Some MediaTek models can be unlocked via fastboot, but official firmware and documentation are scarce — proceed only with verified resources.",
    accent: "from-cyan-500/30 to-sky-500/20",
    bootloaderPolicy:
      "Unlock support is inconsistent across the lineup and firmware is hard to source. Treat every model as 'verify first'.",
    popularity: 40,
    models: [
      {
        name: "itel P65",
        slug: "itel-p65",
        year: "2024",
        bootloader: "varies",
        difficulty: "Advanced",
        chipset: "MediaTek (entry)",
        summary:
          "Check Developer Options for OEM Unlocking. Root depends on obtaining the exact stock boot.img — currently community-dependent.",
      },
      {
        name: "itel S24",
        slug: "itel-s24",
        year: "2024",
        bootloader: "varies",
        difficulty: "Advanced",
        chipset: "MediaTek Helio G91",
        summary:
          "Unlock feasibility varies by firmware build. Do not flash without a verified, matching boot image.",
      },
    ],
  },
  {
    name: "Oppo",
    slug: "oppo",
    description:
      "ColorOS devices can sometimes be unlocked via the in-app Deep Testing request, but approval is limited, region-restricted, and voids warranty.",
    accent: "from-green-500/30 to-emerald-500/20",
    bootloaderPolicy:
      "Unlock requires Oppo's Deep Testing application and approval, which is frequently unavailable. Many models cannot be unlocked at all.",
    popularity: 52,
    models: [
      {
        name: "Oppo Reno 11",
        slug: "oppo-reno-11",
        year: "2024",
        bootloader: "varies",
        difficulty: "Expert",
        chipset: "Dimensity 7050",
        summary:
          "Requires an approved Deep Testing unlock. Without it, the bootloader stays locked.",
      },
      {
        name: "Oppo A79",
        slug: "oppo-a79",
        year: "2023",
        bootloader: "locked",
        difficulty: "Expert",
        chipset: "Dimensity 6020",
        summary:
          "Mid-range ColorOS unit with no reliable unlock path on most firmware — typically not rootable.",
      },
    ],
  },
  {
    name: "Vivo",
    slug: "vivo",
    description:
      "Vivo and iQOO generally do NOT support official bootloader unlocking. For most models, rooting is simply not possible.",
    accent: "from-indigo-500/30 to-violet-500/20",
    bootloaderPolicy:
      "No official unlock tool for the vast majority of models. Treat Vivo devices as non-rootable unless a verified exploit exists.",
    popularity: 50,
    models: [
      {
        name: "Vivo Y28",
        slug: "vivo-y28",
        year: "2024",
        bootloader: "locked",
        difficulty: "Expert",
        chipset: "Dimensity 6300",
        summary:
          "No official bootloader unlock. Rooting is not supported.",
      },
      {
        name: "iQOO Neo 9",
        slug: "iqoo-neo-9",
        year: "2024",
        bootloader: "locked",
        difficulty: "Expert",
        chipset: "Snapdragon 8 Gen 2",
        summary:
          "Even enthusiast iQOO models lack an official unlock path in most regions.",
      },
    ],
  },
  {
    name: "Nokia (HMD)",
    slug: "nokia",
    description:
      "HMD Global does not provide bootloader unlock codes. With rare historical exceptions, Nokia phones cannot be officially unlocked or rooted.",
    accent: "from-blue-500/30 to-cyan-500/20",
    bootloaderPolicy:
      "No official unlock program. The bootloader is locked and rooting is not possible on essentially the entire modern lineup.",
    popularity: 30,
    models: [
      {
        name: "Nokia G42",
        slug: "nokia-g42",
        year: "2023",
        bootloader: "locked",
        difficulty: "Expert",
        chipset: "Snapdragon 480+",
        summary:
          "Bootloader is locked with no HMD-provided code. Not rootable.",
      },
      {
        name: "Nokia X30",
        slug: "nokia-x30",
        year: "2022",
        bootloader: "locked",
        difficulty: "Expert",
        chipset: "Snapdragon 695",
        summary:
          "No official unlock. Rooting is not supported.",
      },
    ],
  },
  {
    name: "Huawei · Honor",
    slug: "huawei",
    description:
      "Huawei officially ended bootloader unlocking in mid-2018. Modern Huawei (and most Honor) devices cannot be unlocked or rooted through any official means.",
    accent: "from-rose-500/30 to-red-500/20",
    bootloaderPolicy:
      "Official unlock codes were discontinued in 2018. Paid third-party 'unlock' services are unreliable and risky — there is no supported path.",
    popularity: 35,
    models: [
      {
        name: "Huawei Pura 70",
        slug: "huawei-pura-70",
        year: "2024",
        bootloader: "locked",
        difficulty: "Expert",
        chipset: "Kirin 9010",
        summary:
          "Locked bootloader, no official unlock. Rooting is not possible.",
      },
      {
        name: "Honor Magic 6",
        slug: "honor-magic-6",
        year: "2024",
        bootloader: "locked",
        difficulty: "Expert",
        chipset: "Snapdragon 8 Gen 3",
        summary:
          "No official unlock program. Treat as non-rootable.",
      },
    ],
  },
];

export const brandBySlug = (slug: string) =>
  brands.find((b) => b.slug === slug);

export const allModels = brands.flatMap((b) =>
  b.models.map((m) => ({ ...m, brand: b.name, brandSlug: b.slug })),
);

export type ModelWithBrand = (typeof allModels)[number];

export const findModel = (brandSlug: string, modelSlug: string) => {
  const brand = brandBySlug(brandSlug);
  const model = brand?.models.find((m) => m.slug === modelSlug);
  if (!brand || !model) return null;
  return { brand, model };
};

export const searchModels = (query: string): ModelWithBrand[] => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return allModels
    .filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.brand.toLowerCase().includes(q) ||
        `${m.brand} ${m.name}`.toLowerCase().includes(q),
    )
    .slice(0, 8);
};
