"use client";

import { useActionState } from "react";

import { saveProject } from "@/actions/studio.action";
import { PROJECT_STATUSES } from "@/constants/admin.constant";
import { Button, LinkButton } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import {
  StudioFeedback,
  StudioField,
  StudioFormActions,
  StudioStatusField,
} from "@/components/shared/studio-fields";
import type { projects } from "@/db/schema";

export function ProjectForm({
  project,
}: {
  project?: typeof projects.$inferSelect;
}) {
  const [state, action, pending] = useActionState(
    saveProject.bind(null, project?.id ?? null),
    {},
  );

  return (
    <form action={action}>
      <FieldGroup>
        <StudioField
          name="name"
          label="Project name"
          state={state}
          defaultValue={project?.name}
          maxLength={120}
          required
        />
        <StudioField
          name="client"
          label="Client"
          state={state}
          defaultValue={project?.client}
          maxLength={120}
        />
        <StudioField
          name="description"
          label="Description"
          state={state}
          defaultValue={project?.description}
          maxLength={4000}
          multiline
        />
        <StudioStatusField
          statuses={PROJECT_STATUSES}
          value={state.values?.status ?? project?.status ?? "planned"}
        />
        <StudioFeedback state={state} />
        <StudioFormActions>
          <Button type="submit" disabled={pending}>
            {pending ? "Saving…" : "Save project"}
          </Button>
          <LinkButton href="/dashboard/projects" variant="outline">
            Cancel
          </LinkButton>
        </StudioFormActions>
      </FieldGroup>
    </form>
  );
}
