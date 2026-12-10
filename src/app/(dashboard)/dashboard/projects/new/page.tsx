import { AdminHeading } from "@/components/dashboard/admin-heading";
import { ProjectForm } from "@/components/dashboard/project-form";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdmin } from "@/services/admin-session";

export default async function NewProjectPage() {
  await requireAdmin();
  return (
    <>
      <AdminHeading
        title="New project"
        description="Add a project to the studio pipeline."
      />
      <Card className="max-w-2xl">
        <CardContent>
          <ProjectForm />
        </CardContent>
      </Card>
    </>
  );
}
