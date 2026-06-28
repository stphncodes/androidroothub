/**
 * Core domain types for Android Root Hub.
 * These are intentionally framework-agnostic so the same shapes can later be
 * returned from the web-research API / database layer.
 */

export type BootloaderStatus =
  | "unlockable"
  | "unlockable-with-code"
  | "locked"
  | "carrier-locked"
  | "varies";

export type Difficulty = "Easy" | "Moderate" | "Advanced" | "Expert";

export type RiskLevel = "low" | "medium" | "high";

export interface GuideStep {
  title: string;
  description: string;
  /** Optional terminal / ADB command shown in a code block. */
  command?: string;
  note?: string;
}

export interface GuideResource {
  label: string;
  url: string;
  source:
    | "XDA Developers"
    | "Reddit"
    | "Official OEM"
    | "Android Police"
    | "Lifewire"
    | "GitHub (Magisk)"
    | "Other";
}

export interface DeviceModel {
  name: string;
  slug: string;
  /** e.g. "2024", marketing year */
  year?: string;
  bootloader: BootloaderStatus;
  difficulty: Difficulty;
  chipset?: string;
  summary: string;
}

export interface Brand {
  name: string;
  slug: string;
  /** Short brand blurb. */
  description: string;
  /** Tailwind gradient classes used for the brand card accent. */
  accent: string;
  bootloaderPolicy: string;
  popularity: number;
  models: DeviceModel[];
}

export interface RootGuide {
  device: string;
  brand: string;
  bootloader: BootloaderStatus;
  difficulty: Difficulty;
  risk: RiskLevel;
  overview: string;
  requirements: string[];
  tools: { name: string; description: string; url?: string }[];
  steps: GuideStep[];
  warnings: string[];
  resources: GuideResource[];
  /** Whether this guide was synthesised by the research engine vs. static. */
  researched?: boolean;
  updatedAt: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readingTime: string;
  publishedAt: string;
  cover: string;
  content: { heading: string; body: string[] }[];
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  pending?: boolean;
}
