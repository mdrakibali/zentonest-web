import { SOCIAL_LINKS } from "@/constants/social.constant";
import { normalizeHttpsUrl } from "@/lib/contact-links";
import type { SiteSettings } from "@/types/content.type";

type SocialUrls = Pick<
  SiteSettings,
  "facebookUrl" | "linkedinUrl" | "instagramUrl" | "githubUrl"
>;

export function SocialLinks({ urls }: { urls?: SocialUrls }) {
  const urlByName: Record<string, string | undefined> = {
    Facebook: urls?.facebookUrl,
    LinkedIn: urls?.linkedinUrl,
    Instagram: urls?.instagramUrl,
    GitHub: urls?.githubUrl,
  };

  return (
    <ul aria-label="Social profiles" className="mt-3 flex flex-wrap gap-2">
      {SOCIAL_LINKS.map(({ name, icon, href: fallbackHref }) => {
        const resolved = normalizeHttpsUrl(urlByName[name] ?? fallbackHref);
        const image = (
          <span
            aria-hidden="true"
            className="size-4.5 bg-current mask-contain mask-center mask-no-repeat"
            style={{ maskImage: `url("${icon}")` }}
          />
        );
        const style =
          "grid size-9 place-items-center rounded-full border border-brand-surface-border text-brand-surface-foreground transition-colors hover:border-brand-surface-accent hover:text-brand-surface-accent";
        return (
          <li key={name}>
            {resolved ? (
              <a
                href={resolved}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className={`${style} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent`}
              >
                {image}
              </a>
            ) : (
              <span
                role="img"
                aria-label={`${name} profile unavailable`}
                className="grid size-9 place-items-center rounded-full border border-brand-surface-border text-brand-surface-foreground opacity-60"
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
