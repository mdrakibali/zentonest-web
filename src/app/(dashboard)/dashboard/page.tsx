import { AdminOverview } from "@/components/dashboard/admin-overview";
import { getOverview } from "@/services/studio";

export default async function DashboardPage() {
  return <AdminOverview {...await getOverview()} />;
}
