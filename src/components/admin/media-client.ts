import type { ApiResult } from "./client";

export type MediaItem = {
  id: string;
  url: string;
  ext: string;
  width: number;
  height: number;
  bytes: number;
  alt: string;
  originalName: string;
  createdAt: string;
};

/** Sends the raw file as the request body (the server does not take multipart). The server decides the type from the bytes. */
export async function uploadFile(csrf: string, file: File): Promise<ApiResult<MediaItem>> {
  if (file.size > 5 * 1024 * 1024) return { ok: false, error: { message: "The image is larger than 5 MB." } };
  try {
    const res = await fetch("/api/admin/media", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/octet-stream", "x-csrf-token": csrf, "x-file-name": encodeURIComponent(file.name) },
      body: file,
    });
    if (res.status === 401) {
      window.location.href = "/admin/login";
      return { ok: false, error: { message: "Your session ended. Sign in again." } };
    }
    const j = (await res.json()) as ApiResult<MediaItem>;
    return j && typeof j.ok === "boolean" ? j : { ok: false, error: { message: "Unexpected answer from the server." } };
  } catch {
    return { ok: false, error: { message: "Could not reach the server." } };
  }
}

export const formatBytes = (n: number) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
