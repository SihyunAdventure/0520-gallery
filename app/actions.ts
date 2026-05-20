"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { insertSubmission } from "@/lib/db";

export type SubmitState = {
  error?: string;
  values?: {
    name?: string;
    title?: string;
    url?: string;
    description?: string;
  };
};

const URL_RE = /^https?:\/\/[^\s]+$/i;

export async function createSubmission(
  _prev: SubmitState,
  formData: FormData,
): Promise<SubmitState> {
  const name = String(formData.get("name") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const url = String(formData.get("url") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  const values = { name, title, url, description };

  if (!name || name.length > 30) {
    return { error: "이름을 1~30자로 입력해 주세요.", values };
  }
  if (!title || title.length > 60) {
    return { error: "제목을 1~60자로 입력해 주세요.", values };
  }
  if (!URL_RE.test(url)) {
    return { error: "URL 은 http:// 또는 https:// 로 시작해야 합니다.", values };
  }
  if (description.length > 140) {
    return { error: "한 줄 소개는 140자 이내로 작성해 주세요.", values };
  }

  try {
    await insertSubmission({
      name,
      title,
      url,
      description: description || null,
    });
  } catch (e) {
    console.error("insertSubmission failed", e);
    return {
      error: "저장 중 문제가 발생했어요. 잠시 후 다시 시도해 주세요.",
      values,
    };
  }

  revalidatePath("/");
  redirect("/");
}
