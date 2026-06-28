# Android Root Hub

A modern, SEO-optimized web app that teaches users how to **root, unroot, and debloat** Android devices — with honest, device-specific guidance and the warranty / data-wipe / brick-risk warnings most guides skip.

> Educational content. Rooting can void your warranty, wipe your data, and brick your device. Always back up first and only flash images that match your exact model.

## Features

- **Landing page** — hero, popular devices, latest guides, FAQ, safety warnings, Root Assistant CTA
- **Root guide** (`/root`) — searchable, device-specific Magisk flow (bootloader status, requirements, tools, step-by-step, resources)
- **Unroot guide** (`/unroot`) — temporary unroot, full Magisk removal, factory reset, restore stock, relock bootloader
- **Remove system apps** (`/remove-apps`) — ADB debloat (`pm uninstall --user 0`) with Developer Options, plus no-root methods
- **Device database** (`/devices`) — 12 brands → models → detailed guides, with documented bootloader policies
- **Blog** (`/blog`) — SEO articles (is rooting safe, Magisk setup, fixing bootloops, common errors)
- **Root Assistant** — floating AI-style chatbot grounded in the verified device database (no hallucinated steps)
- **SEO** — metadata, OpenGraph, sitemap, robots, JSON-LD (WebSite / FAQ / HowTo / Article)

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui-style components (Radix primitives)
- Framer Motion + Lucide icons
- Dark-first design with glassmorphism

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Project structure

```
app/          App Router pages, API routes, SEO files (sitemap/robots)
components/    ui/ (primitives), layout/, home/, shared/, guides/, blog/, assistant/
lib/          data/ (brands, guides, blog, faqs), utils, site config, assistant logic
types/        shared TypeScript domain types
```

## Roadmap

- Live web-research engine (XDA / OEM docs / Magisk releases) feeding the guides & assistant
- Admin dashboard (add/edit guides, blog, analytics, search trends)
- Prisma + PostgreSQL persistence

## Disclaimer

Bootloader policies and steps are grounded in widely documented, manufacturer-level realities. Always verify against your exact model and official sources before flashing.
