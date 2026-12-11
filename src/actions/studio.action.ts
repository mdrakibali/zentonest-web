"use server";

import { env } from "cloudflare:workers";
import { eq } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { PROJECTS_CACHE_TAG } from "@/constants/admin.constant";
import { studioDb } from "@/db/client";
import { inquiries, projects } from "@/db/schema";
import { extractFormStrings } from "@/lib/form-data";
import { requestClientKey, requireAdmin } from "@/services/admin-session";
import type {
  InquiryInputs,
  ProjectInputs,
  StudioActionState,
} from "@/types/studio.type";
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

export async function saveProject(
  id: string | null,
  _prevState: StudioActionState<ProjectInputs>,
  formData: FormData,
): Promise<StudioActionState<ProjectInputs>> {
  await requireAdmin();
  if (id !== null && !recordIdSchema.safeParse(id).success) {
    return {
      success: false,
      message: "Invalid project.",
      timestamp: Date.now(),
    };
  }

  const values = extractFormStrings(formData);
  const parsed = projectSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      message: "",
      errors: parsed.error.flatten().fieldErrors,
      inputs: values,
      timestamp: Date.now(),
    };
  }

  try {
    const data = { ...parsed.data, updatedAt: Date.now() };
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
      if (!project) {
        return {
          success: false,
          message: "This project was deleted.",
          inputs: values,
          timestamp: Date.now(),
        };
      }
    }
  } catch {
    console.error("Project save failed");
    return {
      success: false,
      message: "Could not save the project. Try again.",
      inputs: values,
      timestamp: Date.now(),
    };
  }

  refreshProjects();
  if (id) revalidatePath(`/dashboard/projects/${id}`);
  redirect("/dashboard/projects");
}

export async function removeProject(id: string): Promise<StudioActionState> {
  await requireAdmin();
  if (!recordIdSchema.safeParse(id).success) {
    return {
      success: false,
      message: "Invalid project.",
      timestamp: Date.now(),
    };
  }

  try {
    await studioDb().delete(projects).where(eq(projects.id, id));
  } catch {
    console.error("Project deletion failed");
    return {
      success: false,
      message: "Could not delete the project. Try again.",
      timestamp: Date.now(),
    };
  }
  refreshProjects();
  revalidatePath(`/dashboard/projects/${id}`);
  redirect("/dashboard/projects");
}

export async function submitInquiry(
  _prevState: StudioActionState<InquiryInputs>,
  formData: FormData,
): Promise<StudioActionState<InquiryInputs>> {
  const values = extractFormStrings(formData);
  if (values.website) {
    return {
      success: true,
      message: "Your brief was sent.",
      timestamp: Date.now(),
    };
  }

  const parsed = inquirySchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      message: "",
      errors: parsed.error.flatten().fieldErrors,
      inputs: values,
      timestamp: Date.now(),
    };
  }

  try {
    const { success } = await env.INQUIRY_LIMIT.limit({
      key: await requestClientKey(),
    });
    if (!success) {
      return {
        success: false,
        message: "Too many submissions. Try again in a minute.",
        inputs: values,
        timestamp: Date.now(),
      };
    }

    await studioDb()
      .insert(inquiries)
      .values({
        ...parsed.data,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
      });
  } catch {
    console.error("Inquiry submission failed");
    return {
      success: false,
      message: "Could not send your brief. Try again.",
      inputs: values,
      timestamp: Date.now(),
    };
  }

  refreshInquiries();
  return {
    success: true,
    message: "Your brief was sent.",
    timestamp: Date.now(),
  };
}

export async function updateInquiry(
  id: string,
  _prevState: StudioActionState,
  formData: FormData,
): Promise<StudioActionState> {
  await requireAdmin();
  const status = inquiryStatusSchema.safeParse(formData.get("status"));
  if (!recordIdSchema.safeParse(id).success || !status.success) {
    return {
      success: false,
      message: "Choose a valid inquiry status.",
      timestamp: Date.now(),
    };
  }

  try {
    const [inquiry] = await studioDb()
      .update(inquiries)
      .set({ status: status.data })
      .where(eq(inquiries.id, id))
      .returning({ id: inquiries.id });
    if (!inquiry) {
      return {
        success: false,
        message: "This inquiry was deleted.",
        timestamp: Date.now(),
      };
    }
  } catch {
    console.error("Inquiry update failed");
    return {
      success: false,
      message: "Could not update the inquiry. Try again.",
      timestamp: Date.now(),
    };
  }

  refreshInquiries();
  revalidatePath(`/dashboard/inquiries/${id}`);
  return {
    success: true,
    message: "Inquiry updated.",
    timestamp: Date.now(),
  };
}

export async function removeInquiry(id: string): Promise<StudioActionState> {
  await requireAdmin();
  if (!recordIdSchema.safeParse(id).success) {
    return {
      success: false,
      message: "Invalid inquiry.",
      timestamp: Date.now(),
    };
  }

  try {
    await studioDb().delete(inquiries).where(eq(inquiries.id, id));
  } catch {
    console.error("Inquiry deletion failed");
    return {
      success: false,
      message: "Could not delete the inquiry. Try again.",
      timestamp: Date.now(),
    };
  }
  refreshInquiries();
  revalidatePath(`/dashboard/inquiries/${id}`);
  redirect("/dashboard/inquiries");
}
