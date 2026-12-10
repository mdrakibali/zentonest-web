export type CaseStudy = Readonly<{
  id: string;
  title: string;
  category: string;
  format: "website" | "application";
  summary: string;
  image: {
    src: string;
    alt: string;
  };
}>;
