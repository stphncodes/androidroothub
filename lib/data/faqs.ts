import type { FaqItem } from "@/types";

export const faqs: FaqItem[] = [
  {
    question: "What does rooting an Android phone actually do?",
    answer:
      "Rooting gives you superuser (administrator) access to Android's underlying Linux system. With root you can remove preinstalled apps completely, run advanced automation, back up app data fully, and install system-level mods. The modern, safe approach uses Magisk, which roots 'systemless-ly' so changes are easier to reverse.",
  },
  {
    question: "Is rooting safe, and will it brick my phone?",
    answer:
      "Done carefully on a supported device it is generally safe, but it is never zero-risk. The biggest dangers are flashing the wrong firmware (which can hard-brick the phone) and losing access to banking/DRM apps. Always back up first, only flash images that match your exact model, and read the device-specific guide before you start.",
  },
  {
    question: "Will rooting void my warranty?",
    answer:
      "In most cases yes. Unlocking the bootloader is usually recorded by the manufacturer, and brands like Samsung trip a permanent Knox e-fuse that cannot be reset even after you unroot. Some regions have consumer laws that protect hardware faults regardless, but assume software support is gone.",
  },
  {
    question: "Do I lose my data when I root?",
    answer:
      "Yes — unlocking the bootloader forces a full factory reset, wiping all photos, messages and apps. This is a security feature. Back everything up to a PC or cloud before you begin. Rooting itself (after unlock) doesn't wipe data, but the unlock step always does.",
  },
  {
    question: "Can every Android phone be rooted?",
    answer:
      "No. Rooting requires an unlockable bootloader. Google Pixel, most Exynos Samsungs, OnePlus and Xiaomi can be unlocked, but Huawei (since 2018), most Nokia/HMD, most Vivo, and US carrier-locked Snapdragon Samsungs cannot. If the bootloader can't be unlocked, there is no safe way to root — and we'll tell you so instead of inventing steps.",
  },
  {
    question: "What's the difference between removing and disabling a system app?",
    answer:
      "`pm uninstall --user 0` removes the app for your user but keeps it in the firmware, so it's reversible and needs no root. Disabling just hides and stops it. Truly deleting a system APK from /system requires root. For most people, the reversible ADB '--user 0' uninstall is the safest way to debloat.",
  },
  {
    question: "Do I need root just to remove bloatware?",
    answer:
      "No. You can uninstall most preinstalled apps for your user with a single ADB command and USB debugging — no root, no unlocked bootloader. Root is only needed if you want to physically delete the APK from the system partition.",
  },
  {
    question: "How do I undo root if something goes wrong?",
    answer:
      "Open Magisk → Uninstall → Complete Uninstall to restore the stock boot image, or flash the official firmware with your OEM's tool. You can then relock the bootloader on fully-stock software. See the Unroot guide for the full sequence.",
  },
];
