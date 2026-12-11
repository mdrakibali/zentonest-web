"use client";

import { Loader2 } from "lucide-react";
import { useActionState } from "react";

import { saveProject } from "@/actions/studio.action";
import {
  StudioFeedback,
  StudioField,
  StudioFormActions,
  StudioStatusField,
} from "@/components/shared/studio-fields";
import { Button, LinkButton } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { PROJECT_STATUSES } from "@/constants/admin.constant";
import type { projects } from "@/db/schema";
import type { ProjectInputs, StudioActionState } from "@/types/studio.type";

const PROJECT_INITIAL_STATE: StudioActionState<ProjectInputs> = {
  success: false,
};

export function ProjectForm({
  project,
}: {
  project?: typeof projects.$inferSelect;
}) {
  const [state, action, pending] = useActionState(
    saveProject.bind(null, project?.id ?? null),
    PROJECT_INITIAL_STATE,
  );

  return (
    <form action={action} noValidate>
      <FieldGroup>
        <StudioField
          name="name"
          label="Project name"
          state={state}
          disabled={pending}
          defaultValue={project?.name}
          maxLength={120}
          required
        />
        <StudioField
          name="client"
          label="Client"
          state={state}
          disabled={pending}
          defaultValue={project?.client}
          maxLength={120}
        />
        <StudioField
          name="description"
          label="Description"
          state={state}
          disabled={pending}
          defaultValue={project?.description}
          maxLength={4000}
          multiline
        />
        <StudioStatusField
          statuses={PROJECT_STATUSES}
          value={state.inputs?.status ?? project?.status ?? "planned"}
          disabled={pending}
        />
        <StudioFeedback state={state} />
        <StudioFormActions>
          <Button type="submit" disabled={pending} aria-busy={pending}>
            {pending ? (
              <>
                <Loader2
                  aria-hidden="true"
                  data-icon="inline-start"
                  className="animate-spin"
                />
                <span>Saving…</span>
              </>
            ) : (
              <span>Save project</span>
            )}
          </Button>
          <LinkButton href="/dashboard/projects" variant="outline">
            Cancel
          </LinkButton>
        </StudioFormActions>
      </FieldGroup>
    </form>
  );
}
