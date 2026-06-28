import type {
  BootloaderStatus,
  Difficulty,
  GuideStep,
  RootGuide,
} from "@/types";
import type { Brand, DeviceModel } from "@/types";

export const bootloaderLabel: Record<BootloaderStatus, string> = {
  unlockable: "Unlockable",
  "unlockable-with-code": "Unlockable (code required)",
  locked: "Locked — cannot root",
  "carrier-locked": "Carrier locked",
  varies: "Varies by model/region",
};

export const bootloaderTone: Record<
  BootloaderStatus,
  "success" | "warning" | "destructive"
> = {
  unlockable: "success",
  "unlockable-with-code": "warning",
  locked: "destructive",
  "carrier-locked": "destructive",
  varies: "warning",
};

export const difficultyTone: Record<
  Difficulty,
  "success" | "warning" | "destructive"
> = {
  Easy: "success",
  Moderate: "warning",
  Advanced: "warning",
  Expert: "destructive",
};

export const universalWarnings = [
  "Rooting typically voids your manufacturer warranty.",
  "Unlocking the bootloader performs a full factory reset — every photo, app and message is erased. Back up first.",
  "A wrong firmware or interrupted flash can hard-brick the device. Only flash images that match your exact model and region.",
  "Banking, Google Wallet, Netflix and many DRM apps may stop working once Play Integrity fails.",
  "Samsung Knox and similar e-fuses trip permanently — this cannot be reversed even after unrooting.",
];

const lockedSteps: GuideStep[] = [
  {
    title: "Confirm the bootloader status",
    description:
      "Open Settings → About phone and tap the build number 7 times to reveal Developer Options, then look for an 'OEM Unlocking' toggle. If it is missing or greyed out, the bootloader is locked.",
  },
  {
    title: "Stop here if locked",
    description:
      "For this device the bootloader cannot be unlocked through any official, safe method. Rooting is not possible without a verified exploit, and paid 'unlock services' are high-risk. Do not flash anything.",
    note: "We will not invent steps that don't exist. A locked bootloader means no root.",
  },
];

function unlockSteps(model: DeviceModel, brand: Brand): GuideStep[] {
  const needsCode =
    model.bootloader === "unlockable-with-code" ||
    brand.slug === "motorola" ||
    brand.slug === "xiaomi";

  const steps: GuideStep[] = [
    {
      title: "Back up everything",
      description:
        "Unlocking wipes the phone completely. Copy photos, files and app data to a PC or cloud, and confirm your Google account credentials so you can sign back in.",
    },
    {
      title: "Enable Developer Options",
      description:
        "Settings → About phone → tap 'Build number' seven times until it says 'You are now a developer'.",
    },
    {
      title: "Enable OEM Unlocking & USB debugging",
      description:
        "In Settings → System → Developer options, turn on both 'OEM unlocking' and 'USB debugging'. If OEM unlocking is greyed out, leave the phone on Wi‑Fi for a few hours/days or remove any SIM lock, then retry.",
    },
    {
      title: "Install ADB & Fastboot (Platform Tools)",
      description:
        "Download Google's official SDK Platform Tools on your PC and unzip it. Open a terminal in that folder so the `adb` and `fastboot` commands are available.",
      command: "adb devices   # authorise the RSA prompt on the phone",
    },
  ];

  if (needsCode && brand.slug === "xiaomi") {
    steps.push({
      title: "Bind your account in Mi Unlock",
      description:
        "Add your Mi account to the phone, then run Xiaomi's Mi Unlock Tool on a PC. It will start a mandatory waiting period (often a week or more) before the bootloader can actually be opened.",
      note: "The timer is enforced server-side — there is no legitimate way to skip it.",
    });
  } else if (needsCode && brand.slug === "motorola") {
    steps.push({
      title: "Request an unlock code",
      description:
        "Boot to fastboot, run the command below, and submit the returned string on Motorola's official Bootloader Unlock page. They email a code if your device is eligible.",
      command: "fastboot oem get_unlock_data",
    });
  }

  steps.push(
    {
      title: "Reboot to the bootloader",
      description: "With the phone connected over USB, reboot into fastboot mode.",
      command: "adb reboot bootloader",
    },
    {
      title: "Unlock the bootloader",
      description: needsCode
        ? "Run the unlock command with the code/tool you obtained above, then confirm on the device using the volume + power keys. The phone will factory-reset."
        : "Run the unlock command, then confirm the on-screen warning with the volume + power keys. The phone will factory-reset.",
      command:
        brand.slug === "samsung"
          ? "# Samsung uses Download mode + the on-screen long-press to unlock, not fastboot"
          : "fastboot flashing unlock   # or: fastboot oem unlock",
    },
  );

  return steps;
}

function rootSteps(brand: Brand): GuideStep[] {
  const initBoot =
    brand.slug === "google-pixel" ? "init_boot.img" : "boot.img";
  return [
    {
      title: "Get the exact stock firmware",
      description: `Download the official firmware that matches your current build number precisely, and extract ${initBoot} from it. Flashing a mismatched image is the #1 cause of bootloops.`,
    },
    {
      title: "Patch the boot image with Magisk",
      description: `Install the Magisk app on the phone, choose Install → 'Select and Patch a File', and pick ${initBoot}. Magisk writes a patched copy to your Downloads folder — copy it back to the PC.`,
      note: "Use the official Magisk app from the topjohnwu GitHub releases only.",
    },
    {
      title: "Flash the patched image",
      description:
        "Reboot to the bootloader and flash the Magisk-patched image to the correct slot, then reboot.",
      command: `fastboot flash ${
        brand.slug === "google-pixel" ? "init_boot" : "boot"
      } magisk_patched.img\nfastboot reboot`,
    },
    {
      title: "Verify root",
      description:
        "Open the Magisk app — it should report an installed version and a ramdisk 'Yes'. Install a root checker or run `su` from a terminal to confirm.",
      command: "adb shell\nsu   # a '#' prompt and a Magisk grant request means success",
    },
  ];
}

/**
 * Build a structured, non-hallucinated root guide for a specific device.
 * Steps adapt to the documented bootloader status; locked devices return an
 * explicit "cannot root" guide rather than invented steps.
 */
export function buildRootGuide(brand: Brand, model: DeviceModel): RootGuide {
  const isLocked =
    model.bootloader === "locked" || model.bootloader === "carrier-locked";

  const steps = isLocked
    ? lockedSteps
    : [...unlockSteps(model, brand), ...rootSteps(brand)];

  return {
    device: model.name,
    brand: brand.name,
    bootloader: model.bootloader,
    difficulty: model.difficulty,
    risk: isLocked ? "low" : model.difficulty === "Expert" ? "high" : "medium",
    overview: isLocked
      ? `${brand.name} ${model.name}: ${model.summary} Because the bootloader is locked, this page documents how to confirm that — not a flashing procedure that would not work.`
      : `${brand.name} ${model.name}: ${model.summary} Follow the structured steps below in order, and never flash an image that doesn't match your exact build.`,
    requirements: isLocked
      ? [
          "A Windows/macOS/Linux PC with ADB installed (to confirm bootloader state)",
          "USB cable",
        ]
      : [
          "A PC with Google's SDK Platform Tools (ADB & Fastboot)",
          "A quality USB data cable",
          "50%+ battery and ~30 minutes of uninterrupted time",
          "The exact stock firmware for your current build (for the boot image)",
          "The official Magisk app (topjohnwu)",
          "A complete backup — unlocking wipes the device",
        ],
    tools: isLocked
      ? [
          {
            name: "ADB (Platform Tools)",
            description: "Used only to read the bootloader/OEM-unlock state.",
            url: "https://developer.android.com/tools/releases/platform-tools",
          },
        ]
      : [
          {
            name: "SDK Platform Tools",
            description: "Official ADB & Fastboot binaries from Google.",
            url: "https://developer.android.com/tools/releases/platform-tools",
          },
          {
            name: "Magisk",
            description:
              "The systemless root solution — patches the boot image and manages root grants.",
            url: "https://github.com/topjohnwu/Magisk/releases",
          },
          ...(brand.slug === "xiaomi"
            ? [
                {
                  name: "Mi Unlock Tool",
                  description:
                    "Xiaomi's official, account-bound bootloader unlock utility.",
                },
              ]
            : []),
        ],
    steps,
    warnings: isLocked
      ? [
          `${brand.name} does not provide a working bootloader unlock for this model.`,
          "Avoid paid 'unlock services' and sketchy APK tools — they are scams or malware.",
        ]
      : universalWarnings,
    resources: [
      {
        label: `${brand.name} ${model.name} root thread`,
        url: `https://xdaforums.com/search/?q=${encodeURIComponent(
          brand.name + " " + model.name + " root",
        )}`,
        source: "XDA Developers",
      },
      {
        label: "Magisk releases & installation docs",
        url: "https://github.com/topjohnwu/Magisk",
        source: "GitHub (Magisk)",
      },
      {
        label: "r/Android & device subreddit discussion",
        url: `https://www.reddit.com/search/?q=${encodeURIComponent(
          brand.name + " " + model.name + " root",
        )}`,
        source: "Reddit",
      },
    ],
    researched: false,
    updatedAt: "2026-06-20",
  };
}

/** Brand/device-agnostic root guide used on /root when no model is selected. */
export const genericRootGuide: RootGuide = {
  device: "Any Android phone",
  brand: "Generic",
  bootloader: "varies",
  difficulty: "Moderate",
  risk: "medium",
  overview:
    "This is the universal Magisk rooting flow that applies to most unlockable Android phones. Search your exact model above for device-specific partition names and quirks — and remember the golden rule: only ever flash images that match your precise build.",
  requirements: [
    "A PC with Google's SDK Platform Tools (ADB & Fastboot)",
    "A quality USB data cable",
    "50%+ battery and ~30 minutes of uninterrupted time",
    "The exact stock firmware for your current build (to extract the boot image)",
    "The official Magisk app (topjohnwu)",
    "A complete backup — unlocking wipes the device",
  ],
  tools: [
    {
      name: "SDK Platform Tools",
      description: "Official ADB & Fastboot binaries from Google.",
      url: "https://developer.android.com/tools/releases/platform-tools",
    },
    {
      name: "Magisk",
      description:
        "The systemless root solution — patches the boot image and manages root grants.",
      url: "https://github.com/topjohnwu/Magisk/releases",
    },
  ],
  steps: [
    {
      title: "Overview & backup",
      description:
        "Understand that unlocking the bootloader wipes everything and usually voids your warranty. Back up photos, files and app data before you touch a single command.",
    },
    {
      title: "Enable Developer Options",
      description:
        "Settings → About phone → tap 'Build number' seven times until it says 'You are now a developer'.",
    },
    {
      title: "Enable OEM Unlocking & USB debugging",
      description:
        "In Developer options, turn on both 'OEM unlocking' and 'USB debugging'. If OEM unlocking is greyed out, your device may not allow unlocking — verify before continuing.",
    },
    {
      title: "Install ADB & Fastboot",
      description:
        "Unzip Google's SDK Platform Tools on your PC and open a terminal there. Confirm the phone is detected.",
      command: "adb devices   # authorise the RSA prompt on the phone",
    },
    {
      title: "Unlock the bootloader",
      description:
        "Reboot to fastboot and unlock. Confirm the on-screen warning with the volume/power keys. The phone factory-resets.",
      command: "adb reboot bootloader\nfastboot flashing unlock",
    },
    {
      title: "Patch the boot image with Magisk",
      description:
        "Extract boot.img (or init_boot.img on newer devices) from firmware matching your build, patch it in the Magisk app, and copy the patched file back to your PC.",
      note: "Use only the official Magisk app from topjohnwu's GitHub.",
    },
    {
      title: "Flash the patched image",
      description: "Flash the Magisk-patched image and reboot.",
      command: "fastboot flash boot magisk_patched.img\nfastboot reboot",
    },
    {
      title: "Verify root",
      description:
        "Open the Magisk app to confirm installation, then test superuser access.",
      command: "adb shell\nsu   # a '#' prompt = root works ✓",
    },
  ],
  warnings: universalWarnings,
  resources: [
    {
      label: "Magisk installation documentation",
      url: "https://github.com/topjohnwu/Magisk/blob/master/docs/install.md",
      source: "GitHub (Magisk)",
    },
    {
      label: "XDA Developers forums",
      url: "https://xdaforums.com/",
      source: "XDA Developers",
    },
    {
      label: "SDK Platform Tools (ADB & Fastboot)",
      url: "https://developer.android.com/tools/releases/platform-tools",
      source: "Official OEM",
    },
  ],
  updatedAt: "2026-06-20",
};

/* --------------------------- Static page content -------------------------- */

export const unrootMethods = [
  {
    id: "temporary",
    title: "Temporary unroot",
    risk: "low" as const,
    blurb:
      "Hide root for a single session — handy for a banking app — without removing Magisk.",
    steps: [
      "Open the Magisk app and go to the Superuser tab.",
      "Revoke grants for sensitive apps, or toggle off the modules causing detection.",
      "Use the built-in 'Zygisk' + DenyList (or a maintained equivalent) to hide root from chosen apps.",
      "Reboot if you toggled Zygisk. Root returns to normal afterwards.",
    ],
  },
  {
    id: "full",
    title: "Full unroot (keep bootloader unlocked)",
    risk: "low" as const,
    blurb: "Completely remove root while leaving the bootloader open.",
    steps: [
      "Open Magisk → Uninstall → 'Complete Uninstall'. Magisk restores the original boot image it backed up and reboots.",
      "If you have no backup, flash the stock boot/init_boot image manually with fastboot.",
      "Verify with a root checker — superuser access should be gone.",
    ],
  },
  {
    id: "factory",
    title: "Factory reset",
    risk: "medium" as const,
    blurb: "Wipe user data. Note: a reset alone does NOT remove root or relock the bootloader.",
    steps: [
      "Back up anything important — this erases all user data.",
      "Settings → System → Reset → Erase all data (factory reset).",
      "Remember: this clears your files but the patched boot image and unlocked bootloader remain until you reflash/relock.",
    ],
  },
  {
    id: "stock",
    title: "Restore stock firmware",
    risk: "high" as const,
    blurb: "Return the phone to 100% factory software — the cleanest unroot.",
    steps: [
      "Download the full official firmware that matches your model and region.",
      "Flash it with the OEM tool (Odin for Samsung, the Pixel/Fastboot flashing script for Pixels, MiFlash for Xiaomi, etc.).",
      "Let it complete fully — an interrupted flash here can brick the device.",
    ],
  },
  {
    id: "relock",
    title: "Relock the bootloader",
    risk: "high" as const,
    blurb: "Final step to restore the stock security state. Only do this on 100% stock firmware.",
    steps: [
      "Confirm the device currently runs unmodified stock firmware — relocking on a modified system can hard-brick it.",
      "Reboot to the bootloader and run the relock command.",
      "The device factory-resets again on relock.",
    ],
    command: "fastboot flashing lock   # or: fastboot oem lock",
  },
];

export const adbDebloatExamples = [
  {
    label: "List every installed package",
    command: "adb shell pm list packages",
  },
  {
    label: "Filter for a vendor's bloatware",
    command: "adb shell pm list packages | grep -i facebook",
  },
  {
    label: "Uninstall an app for the current user (reversible, safe)",
    command: "adb shell pm uninstall --user 0 com.facebook.appmanager",
  },
  {
    label: "Disable instead of uninstalling",
    command: "adb shell pm disable-user --user 0 com.example.bloat",
  },
  {
    label: "Restore an app you removed with --user 0",
    command: "adb shell cmd package install-existing com.facebook.appmanager",
  },
];

export const safeToRemove = [
  "Facebook stubs & App Manager (com.facebook.*)",
  "Carrier-installed promo apps",
  "Duplicate browsers / app stores you don't use",
  "Gaming and shopping shortcuts pre-loaded by the OEM",
];

export const neverRemove = [
  "com.android.* system services",
  "Anything in com.google.android.gms / Play Services",
  "Dialer, SMS, SystemUI, Settings providers",
  "Packages you can't identify — disable and test first instead",
];
