import { ADMIN_OVERVIEW_NAV_LINK } from "@/constants/navigation.constant";

export function isAdminSectionActive(pathname: string, href: string): boolean {
  return (
    pathname === href ||
    (href !== ADMIN_OVERVIEW_NAV_LINK.href && pathname.startsWith(`${href}/`))
  );
}
