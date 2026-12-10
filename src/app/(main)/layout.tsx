import { HomeMotion } from "@/components/main/home-motion";
import { SiteFooter } from "@/components/main/site-footer";
import { SiteHeader } from "@/components/main/site-header";
import type { MainLayoutProps } from "@/types/layout.type";

export const revalidate = 300;

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <HomeMotion>
      <SiteHeader />
      {children}
      <SiteFooter />
    </HomeMotion>
  );
}
