import type { CASE_STUDY_CONCEPTS } from "@/mocks/case-study.mock";
import type { PROJECT_CONCEPTS } from "@/mocks/project-concept.mock";

type StudyItem = { title: string; description: string };

type StudyDetail = {
  brief: string;
  approach: string;
  audience: string;
  challenges: StudyItem[];
  features: StudyItem[];
  scope: string[];
  stack: { label: string; tools: string[] }[];
  validation: string;
};

type CaseStudyId =
  | (typeof CASE_STUDY_CONCEPTS)[number]["id"]
  | (typeof PROJECT_CONCEPTS)[number]["id"];

export const CASE_STUDY_DETAILS = {
  stockroom: {
    brief:
      "A store manager needs to compare stock across locations before moving inventory or placing a new order.",
    approach:
      "Bring stock levels, open orders, and replenishment alerts into one workspace. Keep filters for location and stock status in view while managers compare items. Model each inventory adjustment as a stock movement, and hold requested quantities until a transfer is approved, expires, or is cancelled.",
    audience:
      "Store managers, inventory planners, and staff who receive transfers across multiple retail locations.",
    challenges: [
      {
        title: "A count is only useful in context",
        description:
          "On-hand units, reserved stock, and incoming orders can tell different stories. Managers need to see each quantity before committing stock to another location.",
      },
      {
        title: "Transfers need follow-through",
        description:
          "A request should stay visible from approval through receipt so two stores do not plan around the same units.",
      },
    ],
    features: [
      {
        title: "Cross-store inventory",
        description:
          "Compare availability by SKU and location, with separate columns for reserved and incoming units.",
      },
      {
        title: "Replenishment queue",
        description:
          "Review items below their location’s threshold and open the stock record before requesting a transfer or order.",
      },
      {
        title: "Transfer history",
        description:
          "Follow a request from submission to receipt and review who changed its status.",
      },
    ],
    scope: [
      "Inventory UX",
      "Dashboard development",
      "Stock and transfer data modelling",
    ],
    stack: [
      {
        label: "Web",
        tools: ["Next.js", "TypeScript"],
      },
      {
        label: "Data",
        tools: ["PostgreSQL", "Drizzle"],
      },
      {
        label: "Hosting",
        tools: ["Vercel"],
      },
    ],
    validation:
      "Test with fixtures covering a late purchase order, a partially received transfer, and two requests for the same stock. Check that both managers can explain which quantity is available.",
  },
  "dispatch-desk": {
    brief:
      "A dispatcher needs to assign deliveries while keeping track of route changes and delayed stops.",
    approach:
      "Pair a live route view with a prioritized stop list. Give exceptions a visible status so dispatchers can find and reassign them without leaving the dashboard. Keep delivery assignments separate from incoming location events so an older update cannot overwrite a confirmed reassignment.",
    audience:
      "Delivery dispatchers, route leads, and drivers receiving updated stop instructions in the field.",
    challenges: [
      {
        title: "Priorities change mid-shift",
        description:
          "A late stop can affect the rest of the route. Dispatchers need to understand the next consequence before moving a delivery.",
      },
      {
        title: "Updates can arrive out of order",
        description:
          "A driver’s latest location and the last confirmed stop status can have different timestamps.",
      },
    ],
    features: [
      {
        title: "Route and stop workspace",
        description:
          "Keep the selected route and its stops in sync across the map and list.",
      },
      {
        title: "Exception inbox",
        description:
          "Sort delayed and unassigned stops by urgency, then review the affected route before acting.",
      },
      {
        title: "Assignment confirmation",
        description:
          "Show the driver and revised stop order before applying a change.",
      },
    ],
    scope: [
      "Dispatch workflow design",
      "Map-based web dashboard",
      "Event and notification design",
    ],
    stack: [
      {
        label: "Web",
        tools: ["React", "TypeScript"],
      },
      {
        label: "API",
        tools: ["Hono", "Cloudflare Workers"],
      },
      {
        label: "Data",
        tools: ["PostgreSQL"],
      },
    ],
    validation:
      "Replay a shift with delayed stops and duplicate events. Check that dispatchers can identify which data is current and move a stop without losing the assignment history.",
  },
  "course-studio": {
    brief:
      "Course authors need a straightforward way to publish lessons, while learners need to see what to do next.",
    approach:
      "Organize publishing around a course outline and give learners a progress view with a clear link back to their current lesson. Store a draft outline separately from the published version, and tie completion records to lesson IDs so a reorder preserves progress.",
    audience:
      "Independent instructors, course editors, and learners returning to lessons across devices.",
    challenges: [
      {
        title: "Draft and published states can blur",
        description:
          "An author needs to reorder or revise content while keeping the version learners currently see stable.",
      },
      {
        title: "Learners need a clear restart point",
        description:
          "A percentage alone cannot tell a returning learner which lesson to open or what was previously completed.",
      },
    ],
    features: [
      {
        title: "Course outline editor",
        description:
          "Create sections, reorder lessons, and preview the public outline before publishing.",
      },
      {
        title: "Lesson player",
        description:
          "Keep lesson content and the next lesson available from a consistent navigation rail.",
      },
      {
        title: "Resume learning",
        description:
          "Save progress and take returning learners directly to their most recent incomplete lesson.",
      },
    ],
    scope: [
      "Authoring UX",
      "Responsive learner interface",
      "Publishing and progress data modelling",
    ],
    stack: [
      {
        label: "Web",
        tools: ["Next.js", "TypeScript"],
      },
      {
        label: "Data",
        tools: ["PostgreSQL", "Prisma"],
      },
      {
        label: "Media",
        tools: ["Cloudflare R2"],
      },
    ],
    validation:
      "Run an authoring walkthrough with draft edits and a learner walkthrough on a second device. Check that unpublished changes remain private and progress resumes at the intended lesson.",
  },
  "clinic-flow": {
    brief:
      "A clinic receptionist needs to see appointment availability across providers before confirming or changing a booking.",
    approach:
      "Make provider schedules comparable in a weekly view, and surface appointment status and schedule conflicts during booking. Use the same availability rules for the calendar and booking submission, and guard the confirmation against another booking taking the slot.",
    audience:
      "Reception staff, care coordinators, and clinicians reviewing appointments throughout the day.",
    challenges: [
      {
        title: "A free time slot is not always bookable",
        description:
          "Appointment length, provider availability, and blocked time must all be considered before offering a slot.",
      },
      {
        title: "Changes need a shared record",
        description:
          "Reception and clinicians need a consistent view when an appointment is moved or cancelled.",
      },
    ],
    features: [
      {
        title: "Provider calendar",
        description:
          "Compare providers side by side and filter by appointment status or service.",
      },
      {
        title: "Availability check",
        description:
          "Check duration and conflicting bookings before showing the confirmation step.",
      },
      {
        title: "Appointment history",
        description:
          "Record scheduling changes and show the current status without adding clinical notes to the scheduling workspace.",
      },
    ],
    scope: [
      "Scheduling UX",
      "Responsive staff workspace",
      "Access and booking model",
    ],
    stack: [
      {
        label: "Web",
        tools: ["React", "TypeScript"],
      },
      {
        label: "API",
        tools: ["Node.js", "Express"],
      },
      {
        label: "Data",
        tools: ["PostgreSQL"],
      },
    ],
    validation:
      "Use fictional appointment records to test rescheduling, blocked time, and two simultaneous booking requests. Verify that each staff role can access only its assigned scheduling functions.",
  },
  staybook: {
    brief:
      "Guests need to compare available rooms and understand the price for their dates before starting a booking.",
    approach:
      "Carry dates and guest count through the search, room comparison, and booking steps. Keep availability and pricing together on each result. Resolve rates against the selected stay dates, then recheck the quoted total and room inventory when the guest confirms.",
    audience:
      "Boutique accommodation guests and property staff maintaining room information and availability.",
    challenges: [
      {
        title: "Room comparison needs a consistent price",
        description:
          "Guests comparing two rooms need the same dates, occupancy, and rate assumptions reflected on each result.",
      },
      {
        title: "Availability can change during checkout",
        description:
          "The interface must explain a booking conflict early and keep the guest’s search details when they return to results.",
      },
    ],
    features: [
      {
        title: "Date-aware room search",
        description:
          "Filter room options by dates and occupancy, with the selected stay always visible.",
      },
      {
        title: "Room and rate comparison",
        description:
          "Compare amenities, cancellation information, and the total for the stay.",
      },
      {
        title: "Booking review",
        description:
          "Show a final summary and recheck availability before the guest confirms.",
      },
    ],
    scope: [
      "Booking journey design",
      "Responsive web development",
      "Availability and rate modelling",
    ],
    stack: [
      {
        label: "Web",
        tools: ["Next.js", "TypeScript"],
      },
      {
        label: "Data",
        tools: ["PostgreSQL", "Drizzle"],
      },
      {
        label: "Hosting",
        tools: ["Vercel"],
      },
    ],
    validation:
      "Walk through overlapping requests, a sold-out date, and a rate change. Verify that the last review step exposes price and availability changes before confirmation.",
  },
  trailfinder: {
    brief:
      "Travelers need to decide whether a trail fits their ability and available time before committing to a trip.",
    approach:
      "Put distance, duration, and difficulty beside the map and trail photography. Make route details easy to scan on a phone. Render the essential trail information with the page and load the interactive map separately so the route summary appears first on a slow connection.",
    audience:
      "Day hikers, weekend travelers, and trip planners browsing routes from their phones.",
    challenges: [
      {
        title: "Trail recommendations need practical context",
        description:
          "A decision depends on distance, elevation, estimated time, and how to reach the starting point.",
      },
      {
        title: "Coverage can be uneven near a trail",
        description:
          "Visitors should be able to find the essential route details before opening a full interactive map.",
      },
    ],
    features: [
      {
        title: "Trail shortlist",
        description:
          "Filter routes by difficulty and duration while preserving the selected search region.",
      },
      {
        title: "Route summary",
        description:
          "Show terrain, essential logistics, and the route preview together on each trail page.",
      },
      {
        title: "Trip planning view",
        description:
          "Collect the starting point, travel notes, and a printable overview in one place.",
      },
    ],
    scope: [
      "Information architecture",
      "Responsive website design",
      "Search and trail page implementation",
    ],
    stack: [
      {
        label: "Web",
        tools: ["Next.js", "TypeScript"],
      },
      {
        label: "Mapping",
        tools: ["MapLibre GL JS"],
      },
      {
        label: "Hosting",
        tools: ["Cloudflare Pages"],
      },
    ],
    validation:
      "Compare two similar routes on a small screen and repeat the task with slow connectivity. Check that key trail details remain readable while the map loads.",
  },
  supplyline: {
    brief:
      "Warehouse teams need to spot delayed orders and low stock without reconciling separate reports.",
    approach:
      "Design the dashboard around exceptions, with filters for fulfillment status, SKU, and warehouse. Keep each summary connected to the corresponding order or item. Derive exception totals from the same filters as the detail views and retain the source event time so operators can recognise stale readings.",
    audience:
      "Fulfillment supervisors, warehouse leads, and support staff who follow individual orders.",
    challenges: [
      {
        title: "Summary cards can obscure causes",
        description:
          "A delayed-order total is only actionable when the operator can find the specific order, warehouse, and current stage.",
      },
      {
        title: "Stock and fulfillment status update separately",
        description:
          "An order can remain open while an inventory adjustment is still being processed, so each state needs its own timestamp.",
      },
    ],
    features: [
      {
        title: "Exceptions dashboard",
        description:
          "Review delayed orders and low stock by warehouse, with direct links into the filtered records.",
      },
      {
        title: "Order timeline",
        description:
          "Inspect key fulfillment events and the current reason for a delay.",
      },
      {
        title: "SKU detail",
        description:
          "Review stock by location with recent adjustments and related open orders.",
      },
    ],
    scope: ["Operations research", "Dashboard UX", "Order and stock reporting"],
    stack: [
      {
        label: "Web",
        tools: ["React", "TypeScript"],
      },
      {
        label: "API",
        tools: ["Node.js", "Express"],
      },
      {
        label: "Data",
        tools: ["PostgreSQL"],
      },
    ],
    validation:
      "Seed delayed, partial, and duplicate fulfillment events. Check whether an operator can trace each dashboard count back to individual records and understand when the data was updated.",
  },
  basket: {
    brief:
      "A grocery shopper needs to find essentials quickly and review substitutions before checkout.",
    approach:
      "Group the catalog around recognizable departments, surface previous purchases, and explain substitutions directly in the cart. Rebuild previous orders against the current catalog, then carry item-level replacement preferences through the order review.",
    audience:
      "Households placing recurring grocery orders and shoppers reviewing changes before delivery.",
    challenges: [
      {
        title: "Repeat orders still need review",
        description:
          "An item bought last week could change price, size, or availability before the next shop.",
      },
      {
        title: "Substitutions should be explicit",
        description:
          "Shoppers should know which items may be replaced and where they have asked to skip a replacement.",
      },
    ],
    features: [
      {
        title: "Department browsing",
        description:
          "Find items through familiar sections, with search available throughout the catalog.",
      },
      {
        title: "Buy again",
        description:
          "Build a new draft cart from a past order and show items that have changed.",
      },
      {
        title: "Substitution controls",
        description:
          "Review replacement options at item level before checking out.",
      },
    ],
    scope: [
      "Mobile UX",
      "Cross-platform app design",
      "Catalog and cart data modelling",
    ],
    stack: [
      {
        label: "Mobile",
        tools: ["React Native", "Expo"],
      },
      {
        label: "API",
        tools: ["Hono", "Cloudflare Workers"],
      },
      {
        label: "Data",
        tools: ["PostgreSQL"],
      },
    ],
    validation:
      "Test a repeat order with an unavailable staple and a changed pack size. Verify that the final preview shows what will be ordered and which substitutions are allowed.",
  },
  ledger: {
    brief:
      "People who budget need to see how upcoming bills affect what they can spend today.",
    approach:
      "Pair expected bills with a running cash view, and make spending categories comparable without hiding the transactions behind them. Calculate projections from scheduled entries beside recorded transactions, with the source and date of each projected amount visible in the timeline.",
    audience:
      "People managing household bills and tracking month-to-month spending.",
    challenges: [
      {
        title: "Scheduled bills change what is available",
        description:
          "A balance snapshot can look comfortable even when several recurring payments are due before the next deposit.",
      },
      {
        title: "Categories need a clear source",
        description:
          "A total becomes useful when the user can see and correct the transactions that contributed to it.",
      },
    ],
    features: [
      {
        title: "Upcoming bill timeline",
        description:
          "Show dated obligations alongside a projected balance and identify which entries are estimates.",
      },
      {
        title: "Spending categories",
        description:
          "Compare category totals and open the underlying transactions from the same view.",
      },
      {
        title: "Manual corrections",
        description:
          "Let users update categories and recurring entries while keeping imported or entered transaction details intact.",
      },
    ],
    scope: [
      "Finance dashboard UX",
      "Budget and forecast modelling",
      "Accessible data visualization",
    ],
    stack: [
      {
        label: "Web",
        tools: ["Next.js", "TypeScript"],
      },
      {
        label: "Charts",
        tools: ["Recharts"],
      },
      {
        label: "Data",
        tools: ["PostgreSQL", "Drizzle"],
      },
    ],
    validation:
      "Use sample accounts with irregular income and overlapping bill dates. Check that users can distinguish a recorded amount from a projection and trace a category total back to its entries.",
  },
  haven: {
    brief:
      "Household members need to check and change controls without remembering which device belongs to which room.",
    approach:
      "Organize controls by room and make device state readable at a glance. Put the most frequent lighting and temperature actions on the overview. Track requested actions separately from the last reported device state and time out a command when confirmation never arrives.",
    audience:
      "Household members who share connected lighting, temperature controls, or recurring routines.",
    challenges: [
      {
        title: "Room devices can have conflicting states",
        description:
          "An overview should surface which devices are unavailable and whether the displayed state was recently confirmed.",
      },
      {
        title: "Delayed commands need feedback",
        description:
          "A tap should show whether a command is pending, confirmed, or failed so users do not repeatedly send the same action.",
      },
    ],
    features: [
      {
        title: "Room overview",
        description:
          "Find lights and temperature controls grouped by the space they belong to.",
      },
      {
        title: "Command feedback",
        description:
          "Show pending and confirmed states and offer a retry when a command fails.",
      },
      {
        title: "Saved routines",
        description:
          "Save a set of supported room adjustments and preview the affected devices before running it.",
      },
    ],
    scope: [
      "Mobile interaction design",
      "Device state modelling",
      "Cross-platform interface",
    ],
    stack: [
      {
        label: "Mobile",
        tools: ["React Native", "Expo"],
      },
      {
        label: "API",
        tools: ["Node.js", "Express"],
      },
      {
        label: "Device events",
        tools: ["MQTT"],
      },
    ],
    validation:
      "Prototype against simulated devices that respond normally, slowly, and out of order. Verify that status remains understandable and that a failed command never looks confirmed.",
  },
  commonroom: {
    brief:
      "People looking for workspace need to compare options before deciding whether to visit.",
    approach:
      "Show plans, amenities, and location together so visitors can shortlist spaces before requesting a tour. Use a consistent plan model across all locations and pass the selected site and plan into the enquiry form so visitors can review them before submission.",
    audience:
      "Freelancers, hybrid teams, and operators managing tour enquiries for coworking locations.",
    challenges: [
      {
        title: "Workspace plans can be hard to compare",
        description:
          "Day access, dedicated desks, and team rooms need comparable information about hours, amenities, and capacity.",
      },
      {
        title: "Tour forms need booking context",
        description:
          "Visitors should be able to request a visit without re-entering the location or workspace they already selected.",
      },
    ],
    features: [
      {
        title: "Location pages",
        description:
          "Show workspace options, access details, amenities, and location photography together.",
      },
      {
        title: "Plan comparison",
        description:
          "Give visitors a consistent view of membership types and the practical differences between them.",
      },
      {
        title: "Tour enquiry",
        description:
          "Prefill the chosen location and plan, with a confirmation that explains what happens next.",
      },
    ],
    scope: [
      "Content and page structure",
      "Responsive website development",
      "Enquiry flow design",
    ],
    stack: [
      {
        label: "Web",
        tools: ["Next.js", "TypeScript"],
      },
      {
        label: "Forms",
        tools: ["Zod"],
      },
      {
        label: "Hosting",
        tools: ["Vercel"],
      },
    ],
    validation:
      "Ask people looking for different workspace types to shortlist a location and submit a practice enquiry. Check that the location and plan carry through from comparison to confirmation.",
  },
} as const satisfies Record<CaseStudyId, StudyDetail>;
