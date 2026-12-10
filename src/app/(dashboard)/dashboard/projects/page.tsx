import { Plus } from "lucide-react";
import Link from "next/link";

import { AdminHeading } from "@/components/dashboard/admin-heading";
import {
  StudioPagination,
  studioPage,
} from "@/components/dashboard/studio-pagination";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { STUDIO_PAGE_SIZE } from "@/constants/admin.constant";
import { getProjects } from "@/services/studio";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const page = studioPage((await searchParams).page);
  const projects = await getProjects(page);

  return (
    <>
      <AdminHeading
        title="Studio pipeline"
        description="Track internal studio work from planning to delivery."
        action={
          <LinkButton href="/dashboard/projects/new" variant="cta">
            <Plus data-icon="inline-start" /> New project
          </LinkButton>
        }
      />
      <Card>
        <CardContent>
          {projects.length ? (
            <Table aria-label="Studio projects">
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projects.slice(0, STUDIO_PAGE_SIZE).map((project) => (
                  <TableRow key={project.id}>
                    <TableCell className="max-w-48 whitespace-normal wrap-anywhere">
                      <Link
                        className="font-semibold text-link hover:underline"
                        href={`/dashboard/projects/${project.id}`}
                      >
                        {project.name}
                      </Link>
                    </TableCell>
                    <TableCell className="max-w-48 whitespace-normal wrap-anywhere">
                      {project.client || "—"}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="capitalize">
                        {project.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="py-4 text-sm text-muted-foreground">
              {page === 1
                ? "Create a project to start tracking studio work."
                : "No projects on this page."}
            </p>
          )}
        </CardContent>
      </Card>
      <StudioPagination
        path="/dashboard/projects"
        page={page}
        more={projects.length > STUDIO_PAGE_SIZE}
      />
    </>
  );
}
