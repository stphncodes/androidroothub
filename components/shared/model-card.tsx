import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";

import type { DeviceModel } from "@/types";
import { Badge } from "@/components/ui/badge";
import {
  bootloaderLabel,
  bootloaderTone,
  difficultyTone,
} from "@/lib/data/guides";

export function ModelCard({
  model,
  brandSlug,
}: {
  model: DeviceModel;
  brandSlug: string;
}) {
  return (
    <Link
      href={`/devices/${brandSlug}/${model.slug}`}
      className="group flex h-full flex-col rounded-2xl glass card-hover p-5 hover:-translate-y-1 hover:border-primary/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold tracking-tight group-hover:text-primary">
            {model.name}
          </h3>
          {model.year ? (
            <span className="text-xs text-muted-foreground">{model.year}</span>
          ) : null}
        </div>
        <Badge variant={bootloaderTone[model.bootloader]}>
          {bootloaderLabel[model.bootloader]}
        </Badge>
      </div>

      <p className="mt-3 flex-1 text-sm text-muted-foreground leading-relaxed">
        {model.summary}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          {model.chipset ? (
            <span className="flex items-center gap-1.5">
              <Cpu className="size-3.5" />
              {model.chipset}
            </span>
          ) : null}
          <Badge variant={difficultyTone[model.difficulty]}>
            {model.difficulty}
          </Badge>
        </div>
        <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
      </div>
    </Link>
  );
}
