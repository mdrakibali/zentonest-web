import { notFound } from "next/navigation";

import { removeProject } from "@/actions/studio.action";
import { AdminHeading } from "@/components/dashboard/admin-heading";
import { DeleteRecord } from "@/components/dashboard/delete-record";
import { ProjectForm } from "@/components/dashboard/project-form";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { requireAdmin } from "@/services/admin-session";
import { getProject } from "@/services/studio";
import { recordIdSchema } from "@/validators/studio.validator";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  if (!recordIdSchema.safeParse(id).success) notFound();
  const project = await getProject(id);
  if (!project) notFound();

  return (
    <>
      <AdminHeading
        title="Edit project"
        description="Update details and delivery status."
      />
      <Card className="max-w-2xl">
        <CardContent>
          <ProjectForm key={project.id} project={project} />
        </CardContent>
        <CardFooter className="border-t pt-4">
          <DeleteRecord action={removeProject.bind(null, id)} label="project" />
        </CardFooter>
      </Card>
    </>
  );
}
