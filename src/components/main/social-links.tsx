import { SOCIAL_LINKS } from "@/constants/social.constant";

export function SocialLinks() {
  return (
    <ul aria-label="Social profiles" className="mt-3 flex flex-wrap gap-2">
      {SOCIAL_LINKS.map(({ name, icon, href }) => {
        const image = (
          <span
            aria-hidden="true"
            className="size-4.5 bg-current mask-contain mask-center mask-no-repeat"
            style={{ maskImage: `url("${icon}")` }}
          />
        );
        const style =
          "grid size-9 place-items-center rounded-full border border-brand-surface-border text-brand-surface-foreground";
        return (
          <li key={name}>
            {href?.startsWith("https://") ? (
              <a
                href={href}
                aria-label={name}
                className={`${style} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent`}
              >
                {image}
              </a>
            ) : (
              <span
                role="img"
                aria-label={`${name} profile unavailable`}
                className={`${style} opacity-60`}
              >
                {image}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
