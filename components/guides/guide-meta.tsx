import type { RootGuide } from "@/types";
import { Badge } from "@/components/ui/badge";
import {
  bootloaderLabel,
  bootloaderTone,
  difficultyTone,
} from "@/lib/data/guides";

const riskTone = {
  low: "success",
  medium: "warning",
  high: "destructive",
} as const;

export function GuideMeta({ guide }: { guide: RootGuide }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant={bootloaderTone[guide.bootloader]}>
        Bootloader: {bootloaderLabel[guide.bootloader]}
      </Badge>
      <Badge variant={difficultyTone[guide.difficulty]}>
        {guide.difficulty}
      </Badge>
      <Badge variant={riskTone[guide.risk]}>{guide.risk} risk</Badge>
      {guide.researched ? (
        <Badge variant="glass">Web-researched</Badge>
      ) : null}
    </div>
  );
}
