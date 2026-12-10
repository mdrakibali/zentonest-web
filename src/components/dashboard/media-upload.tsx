"use client";

import { useActionState } from "react";
import { Upload } from "lucide-react";

import { uploadMedia } from "@/actions/studio.action";
import { MEDIA_TYPES } from "@/constants/admin.constant";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { StudioFeedback } from "@/components/shared/studio-fields";

export function MediaUpload() {
  const [state, action, pending] = useActionState(uploadMedia, {});
  return (
    <form action={action}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="file">File</FieldLabel>
          <Input
            id="file"
            name="file"
            type="file"
            required
            accept={MEDIA_TYPES.join(",")}
            aria-describedby="file-limits"
          />
          <FieldDescription id="file-limits">
            JPEG, PNG, WebP, AVIF, GIF or PDF. Up to 5 MB.
          </FieldDescription>
        </Field>
        <StudioFeedback state={state} />
        <Button className="self-start" type="submit" disabled={pending}>
          <Upload data-icon="inline-start" />{" "}
          {pending ? "Uploading…" : "Upload file"}
        </Button>
      </FieldGroup>
    </form>
  );
}
