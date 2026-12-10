import type { CaseStudy } from "@/types/case-study.type";

export const CASE_STUDY_CONCEPTS = [
  {
    id: "stockroom",
    title: "Stockroom",
    category: "Retail operations",
    format: "application",
    summary:
      "An inventory workspace for checking stock, managing orders, and planning replenishment across stores.",
    image: {
      src: "/images/case-study-stockroom.webp",
      alt: "Laptop showing an inventory workspace next to shipping boxes",
    },
  },
  {
    id: "dispatch-desk",
    title: "Dispatch Desk",
    category: "Logistics",
    format: "application",
    summary:
      "A dispatch dashboard for assigning deliveries, following routes, and spotting delays in one place.",
    image: {
      src: "/images/case-study-dispatch.webp",
      alt: "Desktop and mobile dispatch screens showing a delivery route",
    },
  },
  {
    id: "course-studio",
    title: "Course Studio",
    category: "Education software",
    format: "application",
    summary:
      "A learning platform for publishing lessons, organizing courses, and helping learners pick up where they left off.",
    image: {
      src: "/images/case-study-course.webp",
      alt: "Laptop and tablet showing a course catalog and lesson progress",
    },
  },
  {
    id: "clinic-flow",
    title: "Clinic Flow",
    category: "Healthcare",
    format: "application",
    summary:
      "A scheduling workspace for managing appointments and sharing the day’s calendar across a clinic.",
    image: {
      src: "/images/case-study-clinic.webp",
      alt: "Desktop and mobile screens showing a clinic appointment calendar",
    },
  },
  {
    id: "staybook",
    title: "Staybook",
    category: "Travel & hospitality",
    format: "application",
    summary:
      "A booking experience that helps guests compare rooms, check availability, and plan a stay.",
    image: {
      src: "/images/case-study-staybook.webp",
      alt: "Laptop and phone displaying a boutique hotel booking interface",
    },
  },
] as const satisfies readonly CaseStudy[];
