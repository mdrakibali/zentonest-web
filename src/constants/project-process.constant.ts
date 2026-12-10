export const PROJECT_STAGES = [
  { title: "Plan", description: "Agree on scope and priorities." },
  { title: "Build", description: "Design, develop, and test together." },
  { title: "Support", description: "Launch, monitor, and improve." },
] as const;

export const PROCESS_STEPS = [
  {
    id: "discovery",
    title: "Discovery",
    description:
      "We learn what your users need and agree on the goals and scope before work begins.",
  },
  {
    id: "design",
    title: "Design",
    description:
      "We map the key user journeys and share a clickable prototype for feedback.",
  },
  {
    id: "development",
    title: "Development",
    description:
      "We build and test in stages so you can review working features as they take shape.",
  },
  {
    id: "launch",
    title: "Launch & support",
    description:
      "We deploy the product, hand it over to your team, and help resolve issues after launch.",
  },
] as const;
