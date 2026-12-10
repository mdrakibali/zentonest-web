import Image from "next/image";

import { INDUSTRY_GLYPHS } from "@/constants/industry-glyphs.constant";

export function IndustryIcon({
  icon,
  image,
}: {
  icon: keyof typeof INDUSTRY_GLYPHS;
  image?: { src: string; alt: string };
}) {
  const [silhouette, details] = INDUSTRY_GLYPHS[icon];

  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-link">
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={44}
          height={44}
          className="size-11 rounded-xl object-contain p-1"
        />
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="currentColor"
          className="size-7"
        >
          <path d={silhouette} opacity=".38" />
          <path d={details} />
        </svg>
      )}
    </span>
  );
}
