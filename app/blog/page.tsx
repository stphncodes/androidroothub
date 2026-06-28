import type { Metadata } from "next";

import { blogPosts } from "@/lib/data/blog";
import { PageHero } from "@/components/shared/page-hero";
import { BlogCard } from "@/components/blog/blog-card";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Android Rooting Blog — Guides, Tips & Troubleshooting",
  description:
    "SEO articles on Android rooting: is rooting safe, the best root apps, Magisk setup, common errors and how to fix a bootloop after rooting.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const featured = blogPosts.find((p) => p.featured) ?? blogPosts[0];
  const rest = blogPosts.filter((p) => p.slug !== featured.slug);

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={
          <>
            The Android <span className="text-gradient">rooting</span> blog
          </>
        }
        description="Practical, no-hype articles on rooting, debloating and recovering your device — written to actually help, not just rank."
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <section className="mx-auto w-full max-w-6xl px-4 pb-24">
        <div className="mb-6">
          <BlogCard post={featured} featured />
        </div>
        <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <StaggerItem key={post.slug} className="h-full">
              <BlogCard post={post} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </>
  );
}
