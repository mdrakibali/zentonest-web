import { Blocks, HardDrive, Server, Zap, type LucideIcon } from "lucide-react";
import Image from "next/image";

import { TECHNOLOGIES } from "@/constants/technology.constant";

type TechnologyId = keyof typeof TECHNOLOGIES;

const technologySymbols: Partial<Record<TechnologyId, LucideIcon>> = {
  vinext: Zap,
  opennext: Blocks,
  hostinger: HardDrive,
  vps: Server,
};

export function TechnologyTile({ technology }: { technology: TechnologyId }) {
  const Symbol = technologySymbols[technology];

  return (
    <li className="flex min-h-28 flex-col items-center justify-center gap-2.5 rounded-xl border border-border bg-card px-2 py-4 text-center sm:min-h-32">
      <span className="grid size-13 place-items-center rounded-xl bg-brand-surface-foreground">
        {Symbol ? (
          <Symbol
            aria-hidden="true"
            className="size-8 text-brand-surface"
            strokeWidth={1.75}
          />
        ) : (
          <Image
            src={`/tech/${technology === "reactnative" ? "react" : technology}.svg`}
            alt=""
            width={36}
            height={36}
            className="size-9 object-contain"
          />
        )}
      </span>
      <span className="text-sm font-semibold text-card-foreground">
        {TECHNOLOGIES[technology]}
      </span>
    </li>
  );
}
