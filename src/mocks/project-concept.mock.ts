import type { CaseStudy } from "@/types/case-study.type";

export const PROJECT_CONCEPTS = [
  {
    id: "trailfinder",
    title: "Trailfinder",
    category: "Travel website",
    format: "website",
    summary:
      "A travel discovery site for comparing trails and planning a trip.",
    image: {
      src: "/images/project-trailfinder.webp",
      alt: "Travel discovery website with mountain photography and route information",
    },
  },
  {
    id: "supplyline",
    title: "Supplyline",
    category: "Operations dashboard",
    format: "application",
    summary: "A dashboard for tracking orders and stock across a warehouse.",
    image: {
      src: "/images/project-supplyline.webp",
      alt: "Warehouse dashboard with charts and stock overview on a desktop monitor",
    },
  },
  {
    id: "basket",
    title: "Basket",
    category: "Grocery app",
    format: "application",
    summary:
      "A grocery app for browsing produce, placing an order, and reordering essentials.",
    image: {
      src: "/images/project-basket.webp",
      alt: "Two phones showing a grocery catalog and shopping basket",
    },
  },
  {
    id: "ledger",
    title: "Ledger",
    category: "Fintech dashboard",
    format: "application",
    summary:
      "A budgeting workspace for following spending and planning upcoming bills.",
    image: {
      src: "/images/project-ledger.webp",
      alt: "Financial planning dashboard with spending charts on a laptop",
    },
  },
  {
    id: "haven",
    title: "Haven",
    category: "Smart home app",
    format: "application",
    summary:
      "A smart home app for controlling lights and temperature room by room.",
    image: {
      src: "/images/project-haven.webp",
      alt: "Phone screens showing lighting and temperature controls for a smart home",
    },
  },
  {
    id: "commonroom",
    title: "Commonroom",
    category: "Coworking website",
    format: "website",
    summary:
      "A coworking website for comparing workspaces and requesting a tour.",
    image: {
      src: "/images/project-commonroom.webp",
      alt: "Coworking website showing warm timber interiors and workspace options",
    },
  },
] as const satisfies readonly CaseStudy[];
