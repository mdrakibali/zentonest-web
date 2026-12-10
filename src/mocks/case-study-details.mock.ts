import type { CASE_STUDY_CONCEPTS } from "@/mocks/case-study.mock";
import type { PROJECT_CONCEPTS } from "@/mocks/project-concept.mock";

type CaseStudyId =
  | (typeof CASE_STUDY_CONCEPTS)[number]["id"]
  | (typeof PROJECT_CONCEPTS)[number]["id"];

export const CASE_STUDY_DETAILS = {
  stockroom: {
    brief:
      "A store manager needs to compare stock across locations before moving inventory or placing a new order.",
    approach:
      "Bring stock levels, open orders, and replenishment alerts into one workspace. Keep filters for location and stock status in view while managers compare items.",
  },
  "dispatch-desk": {
    brief:
      "A dispatcher needs to assign deliveries while keeping track of route changes and delayed stops.",
    approach:
      "Pair a live route view with a prioritized stop list. Give exceptions a visible status so dispatchers can find and reassign them without leaving the dashboard.",
  },
  "course-studio": {
    brief:
      "Course authors need a straightforward way to publish lessons, while learners need to see what to do next.",
    approach:
      "Organize publishing around a course outline and give learners a progress view with a clear link back to their current lesson.",
  },
  "clinic-flow": {
    brief:
      "A clinic receptionist needs to see appointment availability across providers before confirming or changing a booking.",
    approach:
      "Make provider schedules comparable in a weekly view, and surface appointment status and schedule conflicts during booking.",
  },
  staybook: {
    brief:
      "Guests need to compare available rooms and understand the price for their dates before starting a booking.",
    approach:
      "Carry dates and guest count through the search, room comparison, and booking steps. Keep availability and pricing together on each result.",
  },
  trailfinder: {
    brief:
      "Travelers need to decide whether a trail fits their ability and available time before committing to a trip.",
    approach:
      "Put distance, duration, and difficulty beside the map and trail photography. Make route details easy to scan on a phone.",
  },
  supplyline: {
    brief:
      "Warehouse teams need to spot delayed orders and low stock without reconciling separate reports.",
    approach:
      "Design the dashboard around exceptions, with filters for fulfillment status, SKU, and warehouse. Keep each summary connected to the corresponding order or item.",
  },
  basket: {
    brief:
      "A grocery shopper needs to find essentials quickly and review substitutions before checkout.",
    approach:
      "Group the catalog around recognizable departments, surface previous purchases, and explain substitutions directly in the cart.",
  },
  ledger: {
    brief:
      "People who budget need to see how upcoming bills affect what they can spend today.",
    approach:
      "Pair expected bills with a running cash view, and make spending categories comparable without hiding the transactions behind them.",
  },
  haven: {
    brief:
      "Household members need to check and change controls without remembering which device belongs to which room.",
    approach:
      "Organize controls by room and make device state readable at a glance. Put the most frequent lighting and temperature actions on the overview.",
  },
  commonroom: {
    brief:
      "People looking for workspace need to compare options before deciding whether to visit.",
    approach:
      "Show plans, amenities, and location together so visitors can shortlist spaces before requesting a tour.",
  },
} as const satisfies Record<CaseStudyId, { brief: string; approach: string }>;
