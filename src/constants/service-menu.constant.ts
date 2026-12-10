import {
  Boxes,
  Braces,
  CloudUpload,
  LayoutGrid,
  PanelsTopLeft,
  PenTool,
  Settings2,
  Smartphone,
  TrendingUp,
} from "lucide-react";

import type { SERVICE_NAVIGATION_FILTERS } from "@/constants/navigation.constant";
import type { SERVICES } from "@/constants/services.constant";

export const SERVICE_FILTER_ICONS = {
  all: LayoutGrid,
  design: PenTool,
  development: Braces,
  operations: Settings2,
} satisfies Record<
  (typeof SERVICE_NAVIGATION_FILTERS)[number]["id"],
  typeof LayoutGrid
>;

export const SERVICE_MENU_ICONS = {
  "product-design": PenTool,
  "web-development": PanelsTopLeft,
  "custom-software": Boxes,
  "mobile-apps": Smartphone,
  "cloud-devops": CloudUpload,
  "maintenance-growth": TrendingUp,
} satisfies Record<(typeof SERVICES)[number]["slug"], typeof LayoutGrid>;
