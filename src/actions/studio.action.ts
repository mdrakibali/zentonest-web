"use server";

import { env } from "cloudflare:workers";
import { eq } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import {
  MAX_MEDIA_BYTES,
  MEDIA_TYPES,
  PROJECTS_CACHE_TAG,
} from "@/constants/admin.constant";
import { studioDb } from "@/db/client";
import { inquiries, projects } from "@/db/schema";
import { requestClientKey, requireAdmin } from "@/services/admin-session";
import type { StudioActionState } from "@/types/studio.type";
import {
  inquirySchema,
  inquiryStatusSchema,
  projectSchema,
  recordIdSchema,
} from "@/validators/studio.validator";

function refreshProjects() {
  updateTag(PROJECTS_CACHE_TAG);
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects");
}

function refreshInquiries() {
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/inquiries");
}

function refreshMedia() {
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/media");
}

function formText(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
}

export async function saveProject(
  id: string | null,
  _state: StudioActionState,
  form: FormData,
): Promise<StudioActionState> {
  await requireAdmin();
  if (id !== null && !recordIdSchema.safeParse(id).success)
    return { error: "Invalid project." };

  const values = {
    name: formText(form, "name"),
    client: formText(form, "client"),
    description: formText(form, "description"),
    status: formText(form, "status"),
  };
  const result = projectSchema.safeParse(values);
  if (!result.success)
    return { fields: result.error.flatten().fieldErrors, values };

  try {
    const data = { ...result.data, updatedAt: Date.now() };
    if (id === null) {
      await studioDb()
        .insert(projects)
        .values({ ...data, id: crypto.randomUUID() });
    } else {
      const [project] = await studioDb()
        .update(projects)
        .set(data)
        .where(eq(projects.id, id))
        .returning({ id: projects.id });
      if (!project) return { error: "This project was deleted.", values };
    }
  } catch (error) {
    console.error("Project save failed", error);
    return { error: "Could not save the project. Try again.", values };
  }

  refreshProjects();
  if (id) revalidatePath(`/dashboard/projects/${id}`);
  redirect("/dashboard/projects");
}

export async function removeProject(id: string): Promise<StudioActionState> {
  await requireAdmin();
  if (!recordIdSchema.safeParse(id).success)
    return { error: "Invalid project." };

  try {
    await studioDb().delete(projects).where(eq(projects.id, id));
  } catch (error) {
    console.error("Project deletion failed", error);
    return { error: "Could not delete the project. Try again." };
  }
  refreshProjects();
  revalidatePath(`/dashboard/projects/${id}`);
  redirect("/dashboard/projects");
}

export async function submitInquiry(
  _state: StudioActionState,
  form: FormData,
): Promise<StudioActionState> {
  if (formText(form, "website")) return { success: "Your brief was sent." };

  const values = {
    name: formText(form, "name"),
    email: formText(form, "email"),
    subject: formText(form, "subject"),
    message: formText(form, "message"),
  };
  const result = inquirySchema.safeParse(values);
  if (!result.success)
    return { fields: result.error.flatten().fieldErrors, values };

  try {
    const { success } = await env.INQUIRY_LIMIT.limit({
      key: await requestClientKey(),
    });
    if (!success)
      return { error: "Too many submissions. Try again in a minute.", values };
    await studioDb()
      .insert(inquiries)
      .values({
        ...result.data,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
      });
  } catch (error) {
    console.error("Inquiry submission failed", error);
    return { error: "Could not send your brief. Try again.", values };
  }

  refreshInquiries();
  return { success: "Your brief was sent." };
}

export async function updateInquiry(
  id: string,
  _state: StudioActionState,
  form: FormData,
): Promise<StudioActionState> {
  await requireAdmin();
  const status = inquiryStatusSchema.safeParse(form.get("status"));
  if (!recordIdSchema.safeParse(id).success || !status.success)
    return { error: "Choose a valid inquiry status." };

  try {
    const [inquiry] = await studioDb()
      .update(inquiries)
      .set({ status: status.data })
      .where(eq(inquiries.id, id))
      .returning({ id: inquiries.id });
    if (!inquiry) return { error: "This inquiry was deleted." };
  } catch (error) {
    console.error("Inquiry update failed", error);
    return { error: "Could not update the inquiry. Try again." };
  }

  refreshInquiries();
  revalidatePath(`/dashboard/inquiries/${id}`);
  return { success: "Inquiry updated." };
}

export async function removeInquiry(id: string): Promise<StudioActionState> {
  await requireAdmin();
  if (!recordIdSchema.safeParse(id).success)
    return { error: "Invalid inquiry." };

  try {
    await studioDb().delete(inquiries).where(eq(inquiries.id, id));
  } catch (error) {
    console.error("Inquiry deletion failed", error);
    return { error: "Could not delete the inquiry. Try again." };
  }
  refreshInquiries();
  revalidatePath(`/dashboard/inquiries/${id}`);
  redirect("/dashboard/inquiries");
}

export async function uploadMedia(
  _state: StudioActionState,
  form: FormData,
): Promise<StudioActionState> {
  await requireAdmin();
  const file = form.get("file");
  if (
    !(file instanceof File) ||
    file.size === 0 ||
    file.size > MAX_MEDIA_BYTES ||
    !MEDIA_TYPES.includes(file.type)
  ) {
    return { error: "Choose a supported image or PDF up to 5 MB." };
  }

  const name =
    file.name.replace(/[^\p{L}\p{N} ._-]/gu, "_").slice(0, 150) || "file";
  try {
    await env.MEDIA.put(crypto.randomUUID(), file, {
      httpMetadata: { contentType: file.type },
      customMetadata: { name },
    });
  } catch (error) {
    console.error("Media upload failed", error);
    return { error: "Could not upload the file. Try again." };
  }

  refreshMedia();
  return { success: "File uploaded." };
}

export async function removeMedia(id: string): Promise<StudioActionState> {
  await requireAdmin();
  if (!recordIdSchema.safeParse(id).success)
    return { error: "Invalid media file." };

  try {
    await env.MEDIA.delete(id);
  } catch (error) {
    console.error("Media deletion failed", error);
    return { error: "Could not delete the file. Try again." };
  }
  refreshMedia();
  redirect("/dashboard/media");
}
