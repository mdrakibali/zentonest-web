import { AdminHeading } from "@/components/dashboard/admin-heading";
import { SettingsForm } from "@/components/dashboard/settings-form";
import { getAdminSiteSettings } from "@/services/site-settings";

export default async function DashboardSettingsPage() {
  const settings = await getAdminSiteSettings();

  return (
    <>
      <AdminHeading
        title="Site settings"
        description="Manage booking links, WhatsApp, direct phone, hero buttons, and social profiles without editing code."
      />
      <SettingsForm settings={settings} />
    </>
  );
}
