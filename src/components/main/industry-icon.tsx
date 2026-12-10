import { INDUSTRY_GLYPHS } from "@/constants/industry-glyphs.constant";

export function IndustryIcon({ icon }: { icon: keyof typeof INDUSTRY_GLYPHS }) {
  const [silhouette, details] = INDUSTRY_GLYPHS[icon];

  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-link">
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        fill="currentColor"
        className="size-7"
      >
        <path d={silhouette} opacity=".38" />
        <path d={details} />
      </svg>
    </span>
  );
}
