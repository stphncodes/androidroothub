import Link from "next/link";
import { Home, Search } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="text-gradient text-7xl font-bold tracking-tight sm:text-8xl">
        404
      </span>
      <h1 className="mt-4 text-2xl font-bold tracking-tight">
        This page didn&apos;t boot
      </h1>
      <p className="mt-3 text-muted-foreground">
        The guide you&apos;re looking for moved or never existed. Try searching
        for your device or head back home.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild variant="gradient">
          <Link href="/">
            <Home className="size-4" />
            Back home
          </Link>
        </Button>
        <Button asChild variant="glass">
          <Link href="/devices">
            <Search className="size-4" />
            Browse devices
          </Link>
        </Button>
      </div>
    </section>
  );
}
