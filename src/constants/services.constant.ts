export const SERVICES = [
  {
    id: "service-product-design",
    slug: "product-design",
    group: "design",
    menuDescription:
      "Prototype key flows and build a design system your team can use.",
    shortTitle: "UI/UX design",
    title: "UI/UX & Product Design",
    capabilities: ["User flows", "Prototyping", "Design systems"],
    description:
      "Map how people use your product, test the important flows in a clickable prototype, and give your team a design system to build from.",
  },
  {
    id: "service-web-development",
    slug: "web-development",
    group: "development",
    menuDescription: "Build fast websites, storefronts, and web apps.",
    shortTitle: "Web development",
    title: "Web & E-commerce Development",
    capabilities: ["Marketing sites", "Web apps", "Online stores"],
    description:
      "Build a responsive website or storefront with a maintainable codebase and the checkout or integrations your business needs.",
  },
  {
    id: "service-custom-software",
    slug: "custom-software",
    group: "development",
    menuDescription: "Launch a first release or automate a manual workflow.",
    shortTitle: "Custom software",
    title: "Custom Software & MVPs",
    capabilities: ["SaaS MVPs", "Internal tools", "API integrations"],
    description:
      "Turn a product idea into a first release, or replace manual work with software built around your team's workflows and existing tools.",
  },
  {
    id: "service-mobile-apps",
    slug: "mobile-apps",
    group: "development",
    menuDescription: "Build React Native apps for iOS and Android.",
    shortTitle: "Mobile apps",
    title: "Mobile App Development",
    capabilities: ["React Native", "iOS", "Android"],
    description:
      "Design and build mobile apps around the tasks customers need to do on the go, from onboarding and sign-in to the core product experience.",
  },
  {
    id: "service-cloud-devops",
    slug: "cloud-devops",
    group: "operations",
    menuDescription: "Set up hosting, deployments, and monitoring.",
    shortTitle: "Cloud & DevOps",
    title: "Cloud & DevOps",
    capabilities: ["Cloud deployment", "CI/CD", "Monitoring"],
    description:
      "Set up hosting, automate builds and deployments, and add monitoring so your team can release changes and spot problems in production.",
  },
  {
    id: "service-maintenance-growth",
    slug: "maintenance-growth",
    group: "operations",
    menuDescription:
      "Improve performance and support your product after launch.",
    shortTitle: "Support & growth",
    title: "Maintenance, SEO & Growth",
    capabilities: ["Technical SEO", "Performance", "Ongoing support"],
    description:
      "Keep your site current after launch, fix technical issues that affect search visibility, and track where visitors drop off so improvements have a clear starting point.",
  },
] as const;
