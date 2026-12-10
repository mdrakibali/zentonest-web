import { SiteHeader } from "@/components/main/site-header";
import type { MainLayoutProps } from "@/types/layout.type";

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <>
      <SiteHeader />
      {children}
    </>
  );
}
