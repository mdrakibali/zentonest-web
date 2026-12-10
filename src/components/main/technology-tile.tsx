import Image from "next/image";
import {
  ChartLine,
  Cloud,
  CodeXml,
  Database,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

import {
  TECHNOLOGIES,
  type TechnologyCategory,
} from "@/constants/technology.constant";

type TechnologyId = keyof typeof TECHNOLOGIES;

const categoryIcons: Record<TechnologyCategory, LucideIcon> = {
  web: CodeXml,
  mobile: Smartphone,
  backend: Server,
  data: ChartLine,
  cloud: Cloud,
  databases: Database,
};

const technologiesWithoutBrandAsset = new Set<TechnologyId>([
  "vinext",
  "opennext",
  "hostinger",
  "vps",
  "hono",
  "bullmq",
  "drizzle",
  "neon",
]);

export function TechnologyTile({
  technology,
  category,
}: {
  technology: TechnologyId;
  category: TechnologyCategory;
}) {
  const Icon = categoryIcons[category];
  const logo = technology === "reactnative" ? "react" : technology;

  return (
    <li className="flex min-h-28 flex-col items-center justify-center gap-2.5 rounded-xl border border-border bg-card px-2 py-4 text-center sm:min-h-32">
      <span className="grid size-13 place-items-center rounded-xl bg-brand-surface-foreground text-brand-surface">
        {technologiesWithoutBrandAsset.has(technology) ? (
          <Icon aria-hidden="true" className="size-8" strokeWidth={1.75} />
        ) : (
          <Image
            src={`/tech/${logo}.svg`}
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
