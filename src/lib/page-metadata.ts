import type { Metadata } from "next";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string };
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadataBase = siteUrl ? URL.parse(siteUrl) : null;

export function pageMetadata({
  title,
  description,
  path,
  image,
}: PageMetadata): Metadata {
  const socialTitle = `${title} | ZentoNest`;
  const images =
    image && metadataBase
      ? [{ url: new URL(image.src, metadataBase), alt: image.alt }]
      : undefined;

  return {
    title,
    description,
    alternates: metadataBase ? { canonical: path } : undefined,
    openGraph: {
      type: "website",
      siteName: "ZentoNest",
      title: socialTitle,
      description,
      url: metadataBase ? path : undefined,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      images,
    },
  };
}
