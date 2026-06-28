import Link from "next/link";
import { Github, MessageCircle, Rss } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { brands } from "@/lib/data/brands";

const columns = [
  {
    title: "Guides",
    links: [
      { href: "/root", label: "Root Guide" },
      { href: "/unroot", label: "Unroot Guide" },
      { href: "/remove-apps", label: "Remove System Apps" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Top Devices",
    links: brands.slice(0, 5).map((b) => ({
      href: `/devices/${b.slug}`,
      label: b.name,
    })),
  },
  {
    title: "Resources",
    links: [
      { href: "/devices", label: "Device Database" },
      { href: "/blog/is-rooting-android-safe-in-2026", label: "Is Rooting Safe?" },
      { href: "/blog/magisk-setup-step-by-step", label: "Magisk Setup" },
      { href: "/blog/fix-android-bootloop-after-root", label: "Fix Bootloop" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border/60">
      <div className="mx-auto w-full max-w-6xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm text-muted-foreground">
              Researched, device-specific guides to root, unroot and debloat
              Android — with the warnings other sites skip.
            </p>
            <div className="flex items-center gap-2">
              <FooterIcon href="https://github.com/topjohnwu/Magisk" label="GitHub">
                <Github className="size-4" />
              </FooterIcon>
              <FooterIcon href="https://www.reddit.com/r/Android" label="Community">
                <MessageCircle className="size-4" />
              </FooterIcon>
              <FooterIcon href="/blog" label="Blog">
                <Rss className="size-4" />
              </FooterIcon>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {2026} Android Root Hub. Educational content — flash at your own risk.</p>
          <p className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary animate-pulse" />
            Guides verified against XDA, OEM docs & Magisk releases.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-xl glass text-muted-foreground transition-colors hover:text-primary"
    >
      {children}
    </a>
  );
}
