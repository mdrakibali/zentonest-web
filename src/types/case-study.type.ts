export type CaseStudy = Readonly<{
  id: string;
  title: string;
  category: string;
  summary: string;
  image: {
    src: string;
    alt: string;
  };
}>;
